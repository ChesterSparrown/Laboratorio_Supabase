import { createClient } from '@supabase/supabase-js';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// middleware
app.use(express.json());

// conexcion con supabase
console.log({ url: process.env.SUPABASE_URL });
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY,
);



app.get('/', (req, res) => {
    res.send('<h1> Hola desde mi pantalla de inicio</h1>');
});

const PUERTO= 3001;

//obtener usuario //////////////////////////////////////7 
app.get('/usuarios', async(req, res) => {
    //{data, error } => usuarios
    const usuarios = await supabase.from('usuarios').select('*');

    console.log({ usuarios });

    if (usuarios.error) {
        return res.status(500).json({
            error: error.mensage
        });
    }
    res.json(usuarios.data);

});


//obtener usuario por id /////////////////////////////////////////////
app.get('/usuarios/:id', async (req, res) =>{
    const usuarioId = Number(req.params.id);

    if (!Number.isInteger(usuarioId)) {
        return res.status(404).json({
            error: 'proporciono un id invalido'
        });

    }

    const{ data, error} = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', usuarioId)
    .maybeSingle();

    if (error) {
        return res.status(404).json({
            error: error.mensage
        });

    }

    if (!data) {
        return res.status(404).json({
            error: `Usuario ${ usuarioId } no encontrado`
        });
        
    }

    res.json(data);

})


// creacion de usuarios ///////////////////////////////////////////
app.post('/usuarios', async (req, res) => {
    const {nombre} = req.body;

    if (!nombre || typeof nombre !== 'string' ) {
        return res.status(401).json({
            error: 'el nombre es obligatorio',
        });
        
    }

    if (nombre.length < 3 ) {
        return res.status(402).json({
            error: 'el nombre debe tener 3 o mas caracteres',
        });
        
    }

    const {data, error } = await supabase.from('usuarios')
    .insert([{ nombre }])
    .select()
    .single();

    if (error) {
        return res.status(500).json({
            error: error.mensage
    });

    }
    res.status(201).json(data);

    });


// actualizar usuarios ///////////////////////////////////
app.put('/usuarios/:id', async (req, res) => {
     const usuarioId = Number(req.params.id);
     const { nombre } = req.body;
 
    if (!Number.isInteger(usuarioId)) {
        return res.status(600).json({
            error: 'proporciono un id invalido'
        });
    }

    if (!nombre || typeof nombre !== 'string') {
        return res.status(600).json({
            error: 'el nombre es obligatorio'
        });
    }
      
    const {data, error} = await supabase
    .from('usuarios')
    .update({ nombre })
    .eq('id', usuarioId)
    .select()
    .maybeSingle();

    if (error) {
        return res.status(600).json({
            error: error.mensage
    });
    }

    if (!data) {
        return res.status(404).json({
            error: `Usuario ${ usuarioId } no encontrado`
        });  
    }

    res.json(data);

});


// eliminacion de usuario //////////////////////////////////
app.delete('/usuarios/:id', async (req, res) => {
     const usuarioId = Number(req.params.id);
     
 
    if (!Number.isInteger(usuarioId)) {
        return res.status(600).json({
            error: 'proporciono un id invalido'
        });
    }

    const {data, error} = await supabase
    .from('usuarios')
    .delete()
    .eq('id', usuarioId)
    .select()
    .maybeSingle();

    if (error) {
        return res.status(600).json({
            error: error.mensage
    });
    }

    if (!data) {
        return res.status(404).json({
            error: `Usuario ${ usuarioId } no encontrado`
        });  
    }

    res.status(205).end();

});



////// apartee /////////////////////////////////////
app.listen(PUERTO, () =>{
    console.log(`escuchamos a aplicacion http://localhost:${PUERTO}`);
});


// no conozco su usario de git hub ing. para hacer con el login con el 
// archivo que tenia que subir en github
