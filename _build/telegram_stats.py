"""Ежедневный снимок числа подписчиков Telegram-канала R4marketing.

Публичная страница канала (t.me/<name>) содержит счётчик в блоке
.tgme_page_extra. Токен и API тут не нужны; при сбое файл не трогаем.
"""

import html
import json
import os
import re
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'telegram-stats.json'

CHANNEL = os.environ.get('TG_CHANNEL', 'R4marketing')


def update_telegram_stats():
    url = f'https://t.me/{CHANNEL}'
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0',
        'Accept-Language': 'en',
    })
    try:
        page = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
    except Exception as exc:
        print(f'  telegram-stats: ошибка загрузки {exc}')
        return False

    m = re.search(r'tgme_page_extra"[^>]*>([^<]+)<', page)
    if not m:
        print('  telegram-stats: блок счётчика не найден')
        return False
    text = html.unescape(m.group(1))
    num = re.search(r'\d[\d\s.,\u00a0]*', text)
    digits = re.sub(r'\D', '', num.group(0)) if num else ''
    if not digits:
        print(f'  telegram-stats: не удалось разобрать «{text.strip()}»')
        return False

    payload = {
        'updated': datetime.now(timezone.utc).strftime('%Y-%m-%d'),
        'channel': CHANNEL,
        'subscribers': int(digits),
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f"  assets/telegram-stats.json: {payload['subscribers']} subscribers")
    return True


if __name__ == '__main__':
    update_telegram_stats()
