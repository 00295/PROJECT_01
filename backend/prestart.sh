#!/usr/bin/env bash

echo "Run apply migrations"

cd src
alembic upgrade head
cd ..

echo "migrations apply"

exec "$@"