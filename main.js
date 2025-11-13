import { createServer } from 'http';
import { createUser } from './metod/creat.js';
import { readUser } from './metod/read.js';
import { updateUser } from './metod/update.js';
import { deleteUser } from './metod/delete.js';

const server = createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (req.url === '/users' && req.method === 'POST') return createUser(req, res);
    if (req.url === '/users' && req.method === 'GET') return readUser(req, res);
    if (req.url.startsWith('/users/') && req.method === 'GET') return readUser(req, res);
    if (req.url.startsWith('/users/') && req.method === 'PUT') return updateUser(req, res);
    if (req.url.startsWith('/users/') && req.method === 'DELETE') return deleteUser(req, res);

    res.writeHead(404);
    return res.end(JSON.stringify({ 
        message: 'Page not found'
    }));
});
server.listen(3000, () => console.log('Server listening on port', 3000));