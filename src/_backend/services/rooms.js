const supabase = require('../lib/supabaseClient');

/**
 * Fetches a single room from the database by its ID.
 * @param {string} roomId - The ID of the room to fetch.
 * @returns {Promise<{data: object|null, error: object|null}>}
 */
async function getRoomById(roomId) {
  if (!roomId) {
    return { data: null, error: { message: 'Room ID is required.' } };
  }

  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .eq('id', roomId)
    .single(); // .single() assumes the 'id' is unique and returns a single object

  return { data, error };
}

module.exports = {
  getRoomById,
};
