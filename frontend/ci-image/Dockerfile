FROM node:20-alpine

RUN apk -U upgrade \
    && apk add --no-cache \
      chromium \
    && rm -rf /var/lib/apt/lists/* \
        /var/cache/apk/* \
        /usr/share/man \
        /tmp/*

ENV CHROME_BIN=/usr/bin/chromium-browser \
  CHROME_PATH=/usr/lib/chromium/