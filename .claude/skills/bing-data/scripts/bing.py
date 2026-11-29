#!/usr/bin/env python3
"""Чтение данных Bing Webmaster Tools API (только чтение). Аутентификация — API-ключ.

Ключ:   $BING_API_KEY или ~/.config/seo-access/bing-api-key.txt  (вне репозитория, не коммитить!)
Сайт:   --site или $BING_SITE (по умолчанию https://alexey-seleznev.pro/; список доступных — команда `sites`)

Команды:
  sites         подтверждённые сайты в аккаунте
  traffic       клики и показы по дням (GetRankAndTrafficStats)
  queries       топ поисковых запросов (GetQueryStats)
  pages         топ страниц в поиске (GetPageStats)
  crawl         статистика обхода и индексации (GetCrawlStats)
  sitemaps      отправленные карты сайта (GetFeeds)
"""
import argparse, csv, datetime as dt, os, re, sys
from collections import defaultdict

BASE = 'https://ssl.bing.com/webmaster/api.svc/json'
KEY_FILE = os.path.expanduser('~/.config/seo-access/bing-api-key.txt')
DEFAULT_SITE = os.environ.get('BING_SITE', 'https://alexey-seleznev.pro/')


def get_key():
    env = os.environ.get('BING_API_KEY', '').strip()
    if env:
        return env
    if os.path.exists(KEY_FILE):
        return open(KEY_FILE, encoding='utf-8').read().strip()
    return ''


def has_key():
    return bool(get_key())


def parse_date(val):
    m = re.search(r'/Date\((-?\d+)', str(val or ''))
    if m:
        return dt.datetime.fromtimestamp(int(m.group(1)) / 1000, tz=dt.timezone.utc).date().isoformat()
    return str(val or '')[:10]


def call(method, **params):
    try:
        import requests
    except ImportError:
        sys.exit('Нужен пакет: pip install requests')
    key = get_key()
    if not key:
        sys.exit(f'Нет ключа Bing Webmaster API: {KEY_FILE} (или $BING_API_KEY).\nСм. SKILL.md, раздел «Настройка».')
    q = {'apikey': key, **{k: v for k, v in params.items() if v is not None}}
    r = requests.get(f'{BASE}/{method}', params=q, timeout=60)
    if r.status_code >= 400:
        try:
            msg = r.json().get('Message') or r.json().get('ErrorCode') or r.text
        except Exception:
            msg = r.text
        sys.exit(f'HTTP {r.status_code}: {msg}')
    data = r.json()
    return data.get('d', data) if isinstance(data, dict) else data


def out(rows, header, path=None):
    rows = [[str(x) for x in r] for r in rows]
    if path:
        with open(path, 'w', newline='', encoding='utf-8-sig') as f:
            w = csv.writer(f)
            w.writerow(header)
            w.writerows(rows)
        print(f'сохранено: {path} ({len(rows)} строк)')
    widths = [min(90, max(len(x) for x in col)) for col in zip(header, *rows)] if rows else [len(h) for h in header]
    fmt = lambda r: '  '.join(x[:90].ljust(n) for x, n in zip(r, widths))
    print(fmt(header))
    print('  '.join('-' * n for n in widths))
    for r in rows:
        print(fmt(r))


def aggregate_items(raw, key_fields, days=90):
    cutoff = (dt.date.today() - dt.timedelta(days=days)).isoformat()
    agg = defaultdict(lambda: [0, 0, 0.0])  # clicks, impressions, pos*impressions
    for r in raw or []:
        d = parse_date(r.get('Date'))
        if d and d < cutoff:
            continue
        k = next((r.get(f) for f in key_fields if r.get(f)), '')
        if not k:
            continue
        cl = int(r.get('Clicks') or 0)
        imp = int(r.get('Impressions') or 0)
        pos = float(r.get('AvgImpressionPosition') or r.get('AvgClickPosition') or 0)
        agg[k][0] += cl
        agg[k][1] += imp
        agg[k][2] += pos * imp if imp else pos
    res = []
    for k, (cl, imp, pos_w) in agg.items():
        pos = round(pos_w / imp, 1) if imp else round(pos_w, 1)
        res.append([k, cl, imp, pos])
    return sorted(res, key=lambda x: (-x[2], -x[1]))


def traffic_rows(site=DEFAULT_SITE):
    raw = call('GetRankAndTrafficStats', siteUrl=site) or []
    rows = [[parse_date(r.get('Date')), int(r.get('Clicks') or 0), int(r.get('Impressions') or 0)] for r in raw]
    return sorted([r for r in rows if r[0]], key=lambda x: x[0])


def query_rows(site=DEFAULT_SITE, days=90, limit=15):
    return aggregate_items(call('GetQueryStats', siteUrl=site), ('Query',), days)[:limit]


def page_rows(site=DEFAULT_SITE, days=90, limit=15):
    return aggregate_items(call('GetPageStats', siteUrl=site), ('Url', 'Query'), days)[:limit]


def crawl_rows(site=DEFAULT_SITE):
    raw = call('GetCrawlStats', siteUrl=site) or []
    rows = [[parse_date(r.get('Date')), int(r.get('InIndex') or 0), int(r.get('CrawledPages') or 0),
             int(r.get('CrawlErrors') or 0), int(r.get('InLinks') or 0)] for r in raw]
    return sorted([r for r in rows if r[0]], key=lambda x: x[0])


def cmd_sites(_a):
    for s in call('GetUserSites') or []:
        print(f"{s.get('Url')}\tverified={s.get('IsVerified')}")


def cmd_traffic(a):
    rows = traffic_rows(a.site)
    cutoff = (dt.date.today() - dt.timedelta(days=a.days)).isoformat()
    rows = [r for r in rows if r[0] >= cutoff]
    print(f'# {a.site}  GetRankAndTrafficStats  дней: {len(rows)}')
    out(rows, ['date', 'clicks', 'impressions'], a.csv)


def cmd_queries(a):
    rows = query_rows(a.site, a.days, a.limit)
    print(f'# {a.site}  GetQueryStats ({a.days} дн.)  строк: {len(rows)}')
    out(rows, ['query', 'clicks', 'impressions', 'position'], a.csv)


def cmd_pages(a):
    rows = page_rows(a.site, a.days, a.limit)
    print(f'# {a.site}  GetPageStats ({a.days} дн.)  строк: {len(rows)}')
    out(rows, ['page', 'clicks', 'impressions', 'position'], a.csv)


def cmd_crawl(a):
    rows = crawl_rows(a.site)[-a.limit:]
    print(f'# {a.site}  GetCrawlStats  строк: {len(rows)}')
    out(rows, ['date', 'in_index', 'crawled', 'errors', 'in_links'], a.csv)


def cmd_sitemaps(a):
    feeds = call('GetFeeds', siteUrl=a.site) or []
    if not feeds:
        print('Карты сайта не найдены.')
        return
    for f in feeds:
        print(f"{f.get('Url')}  status={f.get('Status')}  urls={f.get('UrlCount')}  lastCrawled={parse_date(f.get('LastCrawled'))}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--site', default=DEFAULT_SITE)
    sub = p.add_subparsers(dest='cmd', required=True)
    sub.add_parser('sites').set_defaults(fn=cmd_sites)
    for name, fn, lim in [('traffic', cmd_traffic, 90), ('queries', cmd_queries, 30),
                          ('pages', cmd_pages, 30), ('crawl', cmd_crawl, 30)]:
        sp = sub.add_parser(name)
        sp.add_argument('--days', type=int, default=90)
        sp.add_argument('--limit', type=int, default=lim)
        sp.add_argument('--csv')
        sp.set_defaults(fn=fn)
    sub.add_parser('sitemaps').set_defaults(fn=cmd_sitemaps)
    a = p.parse_args()
    a.fn(a)


if __name__ == '__main__':
    main()
