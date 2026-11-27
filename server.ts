
import express from 'express';
import { app } from './apps/api/src/app';

const server = express();

server.use(app);

export default server;
