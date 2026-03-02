import express from 'express';
import { createrequest, updateCost, viewrequests } from '../controller/requestcontroller.js';
import upload from '../config/multer.js';

const requestRoutes = express.Router();

requestRoutes.post('/upload/:userId',upload.single('image'),createrequest)
requestRoutes.get('/view',viewrequests)
requestRoutes.put('/update-cost/:id', updateCost)

export default requestRoutes;