export const file = "/PE9AVXLKSQ6uIA32qlV4qv/YenDidii?node-id="
export const guestStart = "9-3"
export const hostStart = "23-1115"

export function prototypePath(id: string) {
  return "/proto" + file + id + "&page-id=2%3A6&starting-point-node-id=" +
    id.replace("-", "%3A") + "&scaling=scale-down&content-scaling=fixed"
}
