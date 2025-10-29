import { sendRedirect } from 'h3'

export default defineEventHandler(event => {
  return sendRedirect(event, '/icons/background.png', 302)
})
