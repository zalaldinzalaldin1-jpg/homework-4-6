import { getData, setData} from '../file-modul.js';

export async function readUser(req, res) {
    if (req.url === '/users' && req.method === 'GET') {
        res.writeHead(200);
        const id = req.url.split('/');
        const users = await getData();
        return res.end(JSON.stringify(users));
    }
    if (req.url.startsWith('/users/') && req.method === 'GET') {
        const id = req.url.split('/')[2];
        const users = await getData();
        const user = users.find(el => el?.id === +id);
        if (!user) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: `User not found by id ${id}`
            }));
        }
        res.writeHead(200);
        return res.end(JSON.stringify(user));
    }
}