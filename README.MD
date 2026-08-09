## Requisitos 

* Node.js ou superior - Conferir a versão: node -v

## Sequência para criar o projeto

Criar o arquivo package.
```
npm init
```

Instalar o Express para gerenciar as requisições, rotas e URLs, entre outras funcionalidades
```
npm install express
```

Instalar os pacotes para suporte ao Typescript
```
npm i --save-dev @types/express
npm i --save-dev @types/node
```

Instalar o compilador projeto Typescript e reiniciar o projeto quando o arquivo é modificado
```
npm i --save-dev ts-node
```

Gerar o arquivo de configuração para o Typescript
```
npx tsc --init
```

Compilar o arquivo Typescript
```
npx tsc
```

Executar o arquivo gerado com Node.js.
```
node dist/index.js
```

Instalar a depedência de forma global, "-g" significa globalmente. Executar o comando através do prompt comando, executar somente se nunca instalou a depêndencia na máquina. Após instalar, reinicie o 
```
npm install -g nodemon
```

Instalar a depedência para rodar processo simultaneamente.
```
npm install --save-dev concurrently
```

compilar o arquivo Typescript com Nodemon. Executar o arquivo gerado.
```
npm run start:watch
```

Iniciar o MySQL instalado no sistema operacional com PowerShell.
```
net start mysql80
```
