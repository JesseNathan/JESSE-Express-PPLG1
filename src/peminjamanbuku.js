import express from 'express'

const app = express();
app.use(express.json());
const PORT = 5500


const dataPeminjam = [
    {id: 1, nama: "jesse", namaBuku: '1000 jalan menuju surga', tanggal: "12/12/2025 - 1/1/2025"},
    {id: 2, nama: "rajiv", namaBuku: 'jujutsu kaisen', tanggal: "15/12/2025 - 1/9/2025"},
    {id: 3, nama: "budi", namaBuku: 'TKA', tanggal: "13/12/2025 - 2/1/2025"},
]

app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const userID = dataPeminjam.find(item => item.id == id);

    if (!userID) {
        return res.status(404).json({ msg: 'error', data: null });
    }

    return res.status(200).json({
        msg: "success",
        data: userID
    });
});


app.post('/users', (req, res) => {
    const { nama, namaBuku, tanggal } = req.params;

    if (!nama || !namaBuku || !tanggal) {
        return res.status(400).json({
            msg: "error",
            error: "nama, namaBuku, dan tanggal wajib diisi"
        });
    }

    const newUser = {
        id: dataPeminjam.length + 1,
        nama,
        namaBuku,
        tanggal
    };

    dataPeminjam.push(newUser);

    return res.status(201).json({
        msg: "User successfully created",
        data: newUser
    });
});

app.delete('/users/:id', (req, res) => {
    const { id } = req.params
    const userIndex = dataPeminjam.findIndex(item => item.id == id);
    
    if (userIndex ===  -1) {
        return res.status(404).json({ msg: 'error', error: "user not found" })
    }

    const deleteUser = dataPeminjam.splice(userIndex, 1)

    return res.status(200).json({
        msg: "success",
        data: deleteUser[0]
    });
})


app.listen(PORT, () => console.log(
    `Server running on http://localhost:${PORT}`
));