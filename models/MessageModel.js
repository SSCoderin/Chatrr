import { mysql_db } from "../lib/database_connect";
import { UserModel } from "./UserModel";
export const MessageModel = {
  init: async () => {
    await mysql_db.execute(`
            CREATE TABLE IF NOT EXISTS messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                sender_id INT NOT NULL,
                receiver_id INT NOT NULL,
                message TEXT NOT NULL,
                image VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (sender_id) REFERENCES users(id),
                FOREIGN KEY (receiver_id) REFERENCES users(id)
            );
        `);
  },
  getMessages: async (myid, usetToChatid) => {
    const result = await mysql_db.execute(
      `
            SELECT * FROM messages
            WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
            ORDER BY created_at ASC
            ;
        `,
      [myid, usetToChatid, usetToChatid, myid]
    );
    return result[0];
  },

  createMessage: async (senderId, receiverId, message, image) => {
    const [result] = await mysql_db.execute(
      `
            INSERT INTO messages (sender_id, receiver_id, message, image)
            VALUES (?,?,?,?)
        `,
      [senderId, receiverId, message, image]
    );
    return result.insertId;
  },
  ChatusersIds: async (myid) => {
    // find the message wher sender_id = myid or receiver_id = myid
    // now from the result give methe list of teh ids if me sis the sender the ns add the id iof reciever , if me is teh reciever then add the id of sender
    // use this id to gethe data of user e fromk usertable
    const [result] = await mysql_db.execute(
      `
            SELECT DISTINCT receiver_id FROM messages
            WHERE sender_id = ?
            UNION
            SELECT DISTINCT sender_id FROM messages
            WHERE receiver_id = ?
        `,
      [myid, myid]
    );
    return result;
  },
};
