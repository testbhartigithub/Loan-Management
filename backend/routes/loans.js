const express = require('express');
const Loan = require('../models/Loan');
const router = express.Router();
let io;

router.setIO = (socketIO) => { io = socketIO; };

router.post('/', async (req, res) => {
  try {
    const { customerId, customerName, amount, loanType, income } = req.body;
    const loan = new Loan({ customerId, customerName, amount, loanType, income });
    await loan.save();
    io?.emit('loanCreated', loan);
    res.json({ success: true, loan });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { role, userId } = req.query;
    const loans = role === 'customer' ? await Loan.find({ customerId: userId }) : await Loan.find();
    res.json({ success: true, loans });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;
    const loan = await Loan.findByIdAndUpdate(req.params.id, { status, notes, updatedAt: new Date() }, { new: true });
    io?.emit('loanUpdated', loan);
    res.json({ success: true, loan });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

module.exports = router;
