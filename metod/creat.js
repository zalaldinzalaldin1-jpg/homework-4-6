import { getData, setData} from '../file-modul.js';

export async function createUser(req, res) {
    if (req.url === '/users' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', async () => {
            const users = await getData();
            const newUser = {
                id: users.length ? users.at(-1)?.id + 1 : 1,
                ...JSON.parse(body)
            };
            users.push(newUser);
            await setData(users);
            res.writeHead(201);
            return res.end(JSON.stringify({
                message: 'User created succesfully'
            }));
        });
    }
}