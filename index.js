import express from 'express'
import mongoose from 'mongoose'
const app = express()

const mongo_url = "mongodb://devamanda:projeto123@Cluster0-shard-00-00.c45vrmv.mongodb.net:27017,Cluster0-shard-00-01.c45vrmv.mongodb.net:27017,Cluster0-shard-00-02.c45vrmv.mongodb.net:27017/Pizzaria-Amanda?ssl=true&replicaSet=atlas-xxx&authSource=admin&retryWrites=true&w=majority"

async function mongo () {
  try {
    await mongoose.connect(mongo_url, {
    
    })
    console.log('MongoDB conectado com sucesso!')
  } catch (erro) {
    console.error('Erro ao conectar no MongoDB:', erro.message)
    process.exit(1)
  }
}

async function iniciar() {
  await mongo()
  
  const port = 5000

  app.get('/', (req, res) => {
    res.json({message: 'To no AR'})
  })

  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
  })
}

iniciar()
