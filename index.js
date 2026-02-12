const express = require ('express')
const exphbs = require('express-handlebars')
const pool = require('./db/conn')

const app = express()

app.use(express.urlencoded({
    extended: true
}))

app.use(express.json())

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars')

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.render('home')
})

app.post('/assignament/insert', (req,res) =>{
    const name = req.body.name
    const assignament = req.body.assignament

    const sql = `INSERT INTO \`tabela-projeto\`(??, ??) VALUES (?, ?)`
    const data =['name', 'assignament', name, assignament]
    pool.query(sql, data, function(err) {
        if(err){
            console.log(err)
        }

        res.redirect('/assignament')
    })
})


app.get('/assignament', (req, res) =>{
    const sql = 'SELECT * FROM \`tabela-projeto\`'
    pool.query(sql, function(err, data){
        if(err){
            console.log(err)
            return
        }        
        const assignaments = data
        res.render('assignaments', {assignaments})
    })
})

app.get('/assignament/:id', (req, res) =>{
    const id = req.params.id
    const sql = `SELECT * FROM \`tabela-projeto\` WHERE ?? = ?`
    const data = ['id', id]

    pool.query(sql, data, function(err, data){
        if(err){
            console.log(err)
            return
        }
        const assignament = data[0]

        res.render('assignament', {assignament})
    })
})

app.post('/assignament/remove/:id', (req, res) =>{
    const id = req.params.id
    const sql = `DELETE FROM \`tabela-projeto\` WHERE ?? = ?`
    const data = ['id', id]
    pool.query(sql, data, function(err){
        if(err){
            console.log(err)
            return
        } 
        res.redirect('/assignament')         
    })
})


app.get('/assignament/edit/:id', (req, res) =>{
    const id = req.params.id
    const sql =  `SELECT * FROM \`tabela-projeto\` WHERE ?? = ?`
    const data = ['id', id]

    pool.query(sql, data, function(err, data){
        if(err){
            console.log(err)
            return
        }
        const assignament = data[0]

        res.render('editassignament', {assignament})
    })
})

app.post('/assignament/updateassignament', (req, res) => {
    const id = req.body.id
    const name = req.body.name
    const assignament = req.body.assignament

    const sql = `UPDATE \`tabela-projeto\` SET ?? = ?, ?? = ? WHERE ?? = ?`
    const data = ['name', name, 'assignament', assignament, 'id', id]
    pool.query(sql, data, function(err){
        if(err){
            console.log(err)
            return
        }  
        res.redirect('/assignament')       
    })
})


app.listen(3000)
