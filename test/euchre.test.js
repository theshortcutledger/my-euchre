const test = require('node:test');
const assert = require('node:assert/strict');
const {
  shuffleAndDeal,
  getLeftOfHost,
  gameStats,
  checkBauerLead,
  initializeRoomScoreboard,
  returnScore,
  checkGameWinner
} = require('../euchre');

test('shuffleAndDeal deals five cards to four players and four kitty cards', () => {
  const users = [0, 1, 2, 3].map((id) => ({ id, cards: [] }));
  const [players, kitty] = shuffleAndDeal(users);

  assert.equal(players.length, 4);
  assert.deepEqual(players.map((player) => player.cards.length), [5, 5, 5, 5]);
  assert.equal(kitty.length, 4);
});

test('getLeftOfHost rotates clockwise from every dealer seat', () => {
  const users = [0, 1, 2, 3].map((id) => ({ id, host: false }));
  for (const dealer of [0, 1, 2, 3]) {
    users.forEach((user) => { user.host = false; });
    users[dealer].host = true;
    assert.equal(getLeftOfHost(users), (dealer + 1) % 4);
  }
});

test('checkBauerLead changes the effective lead suit for a left bower', () => {
  const room = 'test-room';
  gameStats[room] = { currentRoundTrump: '♥', currentRoundLeadSuit: undefined };
  checkBauerLead('J ♦', room);
  assert.equal(gameStats[room].currentRoundLeadSuit, '♥');
  delete gameStats[room];
});

test('checkGameWinner promotes a team at ten points to a game win', () => {
  const room = 'score-room';
  initializeRoomScoreboard(room);
  returnScore(room).goodScore[1] = 10;

  assert.equal(checkGameWinner(room), true);
  assert.equal(returnScore(room).goodScore[0], 1);
  assert.equal(returnScore(room).goodScore[1], 0);
});
