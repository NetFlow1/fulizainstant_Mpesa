
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/stk-push', (req, res) => {
    const { phone, amount } = req.body;

    console.log("STK Request:", phone, amount);

    // Simulate success
    return res.json({
        success: true,
        message: "STK push simulated"
    });
});

app.listen(3000, () => console.log("Backend running on http://localhost:3000"));
