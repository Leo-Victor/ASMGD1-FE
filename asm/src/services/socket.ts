import { io, Socket } from 'socket.io-client'

let socket: Socket

export const connectSocket = (userId: string) => {
  socket = io('http://localhost:3000')

  socket.on('connect', () => {
    console.log('Connected to chat server')
    socket.emit('join', userId)
  })
}

export const getSocket = () => socket
