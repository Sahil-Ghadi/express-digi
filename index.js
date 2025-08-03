import express from "express";

const app = express();
const port = 3000;
app.use(express.json());

const newData = [];
let nextId = 1;

//to accept the data
app.post('/teas', (req, res) => {
    const {name, price} = req.body;
    const newTea = {id: nextId++, name, price};
    newData.push(newTea);
    res.status(201).send(newTea);
});

//to get the data
app.get('/teas', (req, res) => {
    res.status(200).send(newData);
});

//get the data by id
app.get('/teas/:id', (req, res) => {
    const tea = newData.find(t => t.id === parseInt(req.params.id));
    if(! tea){
        return res.status(404).send('Tea not found');
    }
    res.status(200).send(tea);
});

//update the data
app.put('/teas/:id', (req, res) => {
    const tea = newData.find(t => t.id === parseInt(req.params.id));
    if(! tea){
        return res.status(404).send('Tea not found');
    }
    const {name, price} = req.body;
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea)
});

//to delete the data
app.delete('/teas/:id', (req, res) => {
    const index = newData.find(t => t.id === parseInt(req.params.id));
    if( index === -1){
        return res.status(404).send('Tea not found');
    }
    newData.splice(index, 1);
    return res.status(200).send('Deleted');
});

app.listen(port, () => {
    console.log(`Server running at port ${port}`);
})