@@ -19,6 +19,10 @@ app.get('/products/:id', api.getProduct)
app.put('/products/:id', api.editProduct)
app.delete('/products/:id', api.deleteProduct)
app.post('/products', api.createProduct)

app.get('/orders', api.listOrders)
app.get('/orders/', api.createOrder)

// Boot the server
app.listen(port, () => console.log(`Server listening on port ${port}`))