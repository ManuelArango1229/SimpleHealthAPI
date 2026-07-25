FROM node:20-alpine
WORKDIR /app

RUN apk update && apk upgrade --no-cache

RUN rm -rf /usr/local/lib/node_modules/npm \
           /usr/local/lib/node_modules/corepack \
           /opt/yarn-v1.22.22 \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
             /usr/local/bin/yarn /usr/local/bin/yarnpkg

COPY app.js .
USER node
EXPOSE 3000
CMD ["node", "app.js"]