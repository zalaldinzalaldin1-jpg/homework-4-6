import { getData, setData } from '../file-modul.js';

export async function updateUser(req, res) {
    if (req.url.startsWith('/users/') && req.method === 'PUT') {
        const id = req.url.split('/')[2];
        const users = await getData();
        const index = users.findIndex(el => el?.id === +id);
        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: `User not found by ID ${id}`
            }));
        }
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', async () => {
            users[index] = {
                id: +id, ...JSON.parse(body)
            };
            await setData(users);
            res.writeHead(200);
            return res.end(JSON.stringify({
                message: 'User updated successfully'
        }));
        });
    }
}