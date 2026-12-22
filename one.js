const express = require('express');
const app = express();

app.use(express.json());

let books = [
  {id:1, title:'Gatsby', author:'Fitzgerald', price:25, quantity:10},
  {id:2, title:'1984', author:'Orwell', price:15, quantity:5}
];

app.get('/books', (req,res) => res.json(books));

app.get('/books/:id', (req,res) => {
  const book = books.find(b => b.id == req.params.id);
  res.json(book);
});

app.post('/books', (req,res) => {
  const book = {id:books.length+1, ...req.body};
  books.push(book);
  res.status(201).json(book);
});

app.put('/books/:id', (req,res) => {
  const book = books.find(b => b.id == req.params.id);
  if(book) Object.assign(book, req.body);
  res.json(book);
});

app.delete('/books/:id', (req,res) => {
  books = books.filter(b => b.id != req.params.id);
  res.json({message:'Book deleted'});
});

app.listen(3004, () => console.log('Server running'));
