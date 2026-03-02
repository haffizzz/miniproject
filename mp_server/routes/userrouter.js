import express from 'express';
import { login, register } from '../controller/usercontroller.js';

const userrouts = express.Router();

userrouts.post('/register', register)
userrouts.post('/login', login)

export default userrouts;