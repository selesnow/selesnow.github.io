"""Ежедневный снимок статистики YouTube-канала (YouTube Data API v3).

Берёт только totals канала: число подписчиков и суммарные просмотры.
Ключ API и ID канала берутся из окружения (в GitHub Actions — из Secrets),
в репозиторий не попадают. Если ключа нет, файл не трогаем.
"""

import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'youtube-stats.json'

# Радиомиркетинг: канал R4marketing. Можно переопределить через YT_CHANNEL_ID.
CHANNEL_ID = os.environ.get('YT_CHANNEL_ID', 'UCyHC6R3mCCP8bhD9tPbjnzQ')


def update_youtube_stats():
    key = os.environ.get('YT_API_KEY')
    if not key:
        print('  youtube-stats: YT_API_KEY не задан — пропускаю')
        return False
    params = urllib.parse.urlencode({
        'part': 'statistics',
        'id': CHANNEL_ID,
        'key': key,
    })
    url = 'https://www.googleapis.com/youtube/v3/channels?' + params
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            data = json.load(r)
        items = data.get('items') or []
        if not items:
            print('  youtube-stats: канал не найден или API вернул пусто')
            return False
        st = items[0].get('statistics') or {}

        def as_int(v):
            try:
                return int(v)
            except (TypeError, ValueError):
                return None

        payload = {
            'updated': datetime.now(timezone.utc).strftime('%Y-%m-%d'),
            'channel_id': CHANNEL_ID,
            'subscribers': as_int(st.get('subscriberCount')),
            'views': as_int(st.get('viewCount')),
        }
        if payload['subscribers'] is None and payload['views'] is None:
            print('  youtube-stats: API не вернул счётчики — пропускаю')
            return False
        OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding='utf-8')
        print(f"  assets/youtube-stats.json: {payload['views']} views, {payload['subscribers']} subs")
        return True
    except Exception as exc:  # сеть/квота/ключ — не валим сборку
        print(f'  youtube-stats: ошибка {exc}')
        return False


if __name__ == '__main__':
    update_youtube_stats()
