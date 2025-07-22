import db from '../models/index.js';
const User = db.User;

export const getTeamMemberIds = async (supervisorId) => {
  const team = await User.findAll({
    where: { supervisor_id: supervisorId },
    attributes: ['id']
  });
  return team.map(user => user.id);
};
