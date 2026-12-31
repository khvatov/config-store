const express = require('express');
const { KV } = require('./models');

const apiRouter = express.Router();

apiRouter.get('/kv', async (req, res) => {
    try {
        const kvs = await KV.findAll();
        return res.json({ data: kvs });
    } catch (error) {
        console.error('Error fetching key-value pairs:', error);
        res.status(500).json({ error: error.message });
    }

});


apiRouter.get('/kv/:key', async (req, res) => {
    const { key } = req.params;

    try {
        const kv = await KV.findOne({ where: { key: key } });
        if (kv) {
            return res.json({ data: kv });
        }
        return res.status(404).json({ error: 'Key not found' });
    } catch (error) {
        console.error('Error fetching key-value pairs:', error);
        res.status(500).json({ error: error.message });
    }

});

apiRouter.post('/kv', async (req, res) => {
    const { key, value } = req.body;
    if (!key || !value) {
        return res.status(400).json({ error: 'Key and value are required' });
    }


    try {
        const existingKv = await KV.findOne({ where: { key: key } });
        if (existingKv) {
            return res.status(404).json({ error: 'Key already exists' });
        }
        const newKv = await KV.create({ key, value });
        return res.status(201).json({ data: newKv });
    } catch (error) {
        console.error('Error creating key-value pair:', error);
        res.status(500).json({ error: error.message });
    }

});


apiRouter.put('/kv/:key', async (req, res) => {
    const { key } = req.params;
    const { value } = req.body;

    console.debug("Key: " + key);
    console.debug("Value: "+ value);

    if (!value) {
        return res.status(400).json({ error: 'Value is required' });
    }


    try {
        const [updatedCount] = await KV.update( { value }, { where: { key: key } });
        
        if (updatedCount === 0) {
            return res.status(404).json({ error: 'Key not found' });
        }
        const updatedKv = await KV.findOne({ where: { key: key } });
        return res.status(201).json({ data: updatedKv });
    } catch (error) {
        console.error('Error updating key-value pair:', error);
        res.status(500).json({ error: error.message });
    }

});


apiRouter.delete('/kv/:key', async (req, res) => {
    const { key } = req.params;
    if (!key) {
        return res.status(400).json({ error: 'Key is required' });
    }


    try {
        const [deletedCount] = await KV.destroy({ where: { key: key } });
        
        if (deletedCount === 0) {
            return res.status(404).json({ error: 'Key not found' });
        }
        
        return res.status(204).json({ message: 'Key-value pair deleted successfully' });
    } catch (error) {
        console.error('Error deleting key-value pair:', error);
        res.status(500).json({ error: error.message });
    }

});

module.exports = apiRouter;
