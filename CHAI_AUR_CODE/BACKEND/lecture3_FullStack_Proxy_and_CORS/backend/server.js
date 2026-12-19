import express from 'express';
const app = express();

app.get('/', (req,res) => {
    res.send('Server is ready');
});

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'A joke',
            content: 'This is A joke'
        },
        {
            id: 2,
            title: 'Another joke',
            content: 'This is Another joke'
        },
        {
            id: 3,
            title: 'A third joke',
            content: 'This is A third joke'
        },
        {
            id: 4,
            title: 'A fourth joke',
            content: 'This is A fourth joke'
        },
        {
            id: 5,
            title: 'A fifth joke',
            content: 'This is A fifth joke'
        },
    ];
    res.send(jokes);
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at https://localhost:${port}`);
});