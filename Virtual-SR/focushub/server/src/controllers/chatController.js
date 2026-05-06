const chatRepo = require('../repositories/chatRepository');

const getMessages = async (req, res, next) => {
  try {
    const messages = await chatRepo.getMessages(parseInt(req.params.id));
    res.json({ messages });
  } catch (err) { next(err); }
};

module.exports = { getMessages };
