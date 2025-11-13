import { getData, setData} from '../file-modul.js';

export async function deleteUser(req, res) {
    if (req.url.startsWith('/users/') && req.method === 'DELETE') {
        const id = req.url.split('/')[2];
        const users = await getData();
        const index = users.findIndex(el => el?.id === +id);
        if ( index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: `User not found by id ${id}`
            }));
        }
        users.splice(index, 1);
        await setData(users);
        res.writeHead(200);
        return res.end(JSON.stringify({
            message: 'user delte succesfully'
        }));
    }
}