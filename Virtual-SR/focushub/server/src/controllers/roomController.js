const roomService = require('../services/roomService');

const listRooms = async (req, res, next) => {
  try {
    const rooms = await roomService.listRooms(req.query.search);
    res.json({ rooms });
  } catch (err) { next(err); }
};

const getRoom = async (req, res, next) => {
  try {
    const room = await roomService.getRoom(parseInt(req.params.id));
    res.json({ room });
  } catch (err) { next(err); }
};

const createRoom = async (req, res, next) => {
  try {
    const { name, description, capacity, isPrivate, password } = req.body;
    const room = await roomService.createRoom(req.user.id, { name, description, capacity, isPrivate, password });
    res.status(201).json({ room });
  } catch (err) { next(err); }
};

const joinRoom = async (req, res, next) => {
  try {
    await roomService.joinRoom(parseInt(req.params.id), req.user.id, req.body.password);
    res.json({ message: 'Joined room' });
  } catch (err) { next(err); }
};

const leaveRoom = async (req, res, next) => {
  try {
    await roomService.leaveRoom(parseInt(req.params.id), req.user.id);
    res.json({ message: 'Left room' });
  } catch (err) { next(err); }
};

const deleteRoom = async (req, res, next) => {
  try {
    await roomService.deleteRoom(parseInt(req.params.id), req.user.id);
    res.json({ message: 'Room deleted' });
  } catch (err) { next(err); }
};

module.exports = { listRooms, getRoom, createRoom, joinRoom, leaveRoom, deleteRoom };
