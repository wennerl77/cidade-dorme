import { buildApp } from "./app";

const start = async () => {
    const app = await buildApp();

    await app.listen({ port: 3333, host: '0.0.0.0' });
};

start();