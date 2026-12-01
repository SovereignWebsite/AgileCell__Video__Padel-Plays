/* The Padel Studio's library of classic plays, in the padel-play/1 notation (docs/studio/notation.md).
   Every play here is general coaching knowledge, drawn as a teaching diagram: the positions and timings are
   illustrative, not measured, and no play is a claim about any real player or match.
   Team A is the near team (bottom of the behind view, left of the top view); team B the far team. */
(function () {
  'use strict';
  const SOURCE = 'General coaching knowledge, drawn as a teaching diagram. Positions and timings are illustrative. Not a claim about any real player or match.';
  const four = () => [{ id: 'A1', team: 'A', label: 'A1' }, { id: 'A2', team: 'A', label: 'A2' }, { id: 'B1', team: 'B', label: 'B1' }, { id: 'B2', team: 'B', label: 'B2' }];
  const play = (o) => ({ notation: 'padel-play/1', source: SOURCE, players: four(), ...o });
  const L = [
    play({
      id: 'lob-to-take-net', title: 'The lob to take the net', level: 'Beginner', tags: ['lob', 'transition', 'net'],
      summary: 'When the other pair holds the net, a good lob over them is the safest way to win it back.',
      explanation: [
        'In padel the pair at the net usually controls the point. From the back of the court you rarely beat them with power: the glass gives them a second chance and the net player has the better angle.',
        'The lob changes that. Played high and deep, over the net player\'s backhand side when you can, it forces them to turn and run back. While the ball is in the air, both of you walk forward together.',
        'If the lob is good, they can only send back a defensive ball, and you volley from the net. The roles have swapped.',
        'Coaching points: aim high and deep rather than close to the lines; move as a pair, not one at a time; stop and split-step as they hit.'
      ],
      keys: [
        { t: 0, p: { A1: [2.5, 18], A2: [7.5, 18], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 7, y: 7.3, z: 1, ev: 'hit', by: 'B2', shot: 'volley' }, caption: 'The far pair hold the net. You are both at the back.' },
        { t: 1, p: { A1: [2.8, 17.6] }, ball: { x: 3, y: 16.5, z: 0, ev: 'bounce', arc: 0.6 } },
        { t: 1.6, p: { A1: [2.8, 17.6], A2: [7.2, 17.6], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 2.9, y: 17.4, z: 0.9, ev: 'hit', by: 'A1', shot: 'lob', arc: 0.4 }, caption: 'A1 plays a high lob over the net player, deep to the far corner.' },
        { t: 3.4, p: { A1: [3, 13.5], A2: [7, 13.5], B1: [3.6, 6], B2: [7.5, 3] }, ball: { x: 7.5, y: 2, z: 0, ev: 'bounce', arc: 6 }, caption: 'While the lob flies, you both walk up together. B2 has to turn and run.' },
        { t: 4.1, p: { B2: [7.9, 1.5] }, ball: { x: 8, y: 0, z: 1.5, ev: 'wall', arc: 0.6 } },
        { t: 4.8, p: { A1: [3, 13], A2: [7, 13], B1: [3, 3.5], B2: [7.6, 1.3] }, ball: { x: 7.6, y: 1.3, z: 1, ev: 'hit', by: 'B2', shot: 'defence', arc: 0.2 }, caption: 'From deep, the best they can do is a defensive ball.' },
        { t: 6, p: { A1: [3.3, 12.8], A2: [6.8, 12.8], B1: [3, 3], B2: [7.3, 2.5] }, ball: { x: 3.4, y: 12.9, z: 1.2, ev: 'hit', by: 'A1', shot: 'volley', arc: 1.8 }, caption: 'You now hold the net and volley. The point has turned.' },
        { t: 6.9, ball: { x: 6.2, y: 4.2, z: 0, ev: 'bounce', arc: 0.3 } }
      ]
    }),
    play({
      id: 'bandeja-and-recovery', title: 'The bandeja and the recovery', level: 'Intermediate', tags: ['bandeja', 'overhead', 'net'],
      summary: 'Answer a lob with a controlled, sliced overhead, then get straight back to the net.',
      explanation: [
        'When you hold the net, the other pair will lob you. Smashing every lob is risky: a flat smash bounces high off the back glass and comes back.',
        'The bandeja is a controlled overhead played with slice, from the side, at shoulder to head height. It goes deep and stays low off the glass, so the far pair cannot attack it.',
        'Its purpose is not to win the point. It buys time: the ball travels slowly enough for you to step back in to the net before they play again.',
        'Coaching points: turn side-on early; keep the ball in front of you; aim deep and to the side glass; recover forward straight after the hit.'
      ],
      keys: [
        { t: 0, p: { A1: [2.8, 13], A2: [7.2, 13], B1: [2.5, 2.2], B2: [7.5, 2.2] }, ball: { x: 2.6, y: 2.2, z: 0.8, ev: 'hit', by: 'B1', shot: 'lob' }, caption: 'You hold the net. The far pair lob to push you back.' },
        { t: 1.6, p: { A1: [3.1, 15.6], A2: [7, 14] } },
        { t: 1.8, p: { B1: [2.8, 2.5] }, ball: { x: 3, y: 15.3, z: 2.7, ev: 'hit', by: 'A1', shot: 'bandeja', arc: 4.5 }, caption: 'A1 steps back side-on and plays a bandeja: a sliced overhead, deep and low.' },
        { t: 3, p: { A1: [2.9, 13.2], A2: [7, 13], B2: [8, 1.5] }, ball: { x: 8.4, y: 3, z: 0, ev: 'bounce', arc: 0.7 }, caption: 'The bandeja buys time. A1 is back at the net before the far pair can play.' },
        { t: 3.4, p: { B2: [8.2, 1.3] }, ball: { x: 8.7, y: 0, z: 0.7, ev: 'wall', arc: 0.15 }, caption: 'Slice keeps the ball low off the glass, so it cannot be attacked.' },
        { t: 4, p: { A1: [2.9, 13], A2: [7.1, 13], B1: [3, 3], B2: [8.1, 1.2] }, ball: { x: 8.1, y: 1.1, z: 0.8, ev: 'hit', by: 'B2', shot: 'defence', arc: 0.15 } },
        { t: 5.2, p: { A2: [6.6, 12.9] }, ball: { x: 6.4, y: 13, z: 1.1, ev: 'hit', by: 'A2', shot: 'volley', arc: 1.6 }, caption: 'Back in place, you volley the defensive ball with control.' },
        { t: 6, ball: { x: 2.4, y: 4.6, z: 0, ev: 'bounce', arc: 0.3 } }
      ]
    }),
    play({
      id: 'chiquita', title: 'The chiquita', level: 'Intermediate', tags: ['chiquita', 'transition', 'soft'],
      summary: 'A soft, low ball at the feet of the net players, so they must volley up and you can move in.',
      explanation: [
        'The chiquita is a slow, low ball from the back of the court that dips just over the net and lands at the net players\' feet.',
        'A ball at the feet cannot be volleyed down. The net player has to lift it, and a lifted ball is your chance.',
        'As soon as you play it, both of you move forward. When their weak volley comes, you are already at the net.',
        'Coaching points: soft hands and a short swing; aim low over the net, at the feet or into the middle; move up behind the ball.'
      ],
      keys: [
        { t: 0, p: { A1: [2.5, 18], A2: [7.5, 18], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 3, y: 7.3, z: 1, ev: 'hit', by: 'B1', shot: 'volley' }, caption: 'The far pair hold the net and volley deep.' },
        { t: 0.9, p: { A1: [3, 17.9] }, ball: { x: 3.6, y: 16.6, z: 0, ev: 'bounce', arc: 0.5 } },
        { t: 1.5, p: { A1: [3.1, 17.9], A2: [7.4, 17.8] }, ball: { x: 3.2, y: 17.7, z: 0.7, ev: 'hit', by: 'A1', shot: 'chiquita', arc: 0.2 }, caption: 'A1 plays a chiquita: soft and low, dipping at B2\'s feet.' },
        { t: 2.7, p: { A1: [3, 14.6], A2: [7, 14.6], B2: [7, 7.4] }, ball: { x: 6.9, y: 8.3, z: 0, ev: 'bounce', arc: 1.4 }, caption: 'Both of you move forward behind the ball.' },
        { t: 2.95, ball: { x: 6.9, y: 8, z: 0.25, ev: 'hit', by: 'B2', shot: 'low volley', arc: 0.1 }, caption: 'B2 can only lift it with a low volley.' },
        { t: 4.1, p: { A1: [3.3, 12.9], A2: [6.8, 13], B1: [2.9, 7], B2: [7, 7.6] }, ball: { x: 3.5, y: 12.8, z: 1.3, ev: 'hit', by: 'A1', shot: 'volley', arc: 1.8 }, caption: 'The weak ball comes to you at the net. Volley it into the space.' },
        { t: 4.8, ball: { x: 5.2, y: 6.2, z: 0, ev: 'bounce', arc: 0.2 } }
      ]
    }),
    play({
      id: 'back-glass-defence', title: 'Defending off the back glass', level: 'Beginner', tags: ['walls', 'defence', 'glass'],
      summary: 'Let a hard, deep ball come off the back glass: it returns slower and gives you time.',
      explanation: [
        'New players often rush to hit a deep ball before it reaches the glass. In padel you can let it bounce, hit the back glass, and play it as it comes back.',
        'The glass takes pace off the ball. Waiting turns a hard attacking ball into a slower, easier one, and gives you time to choose your shot.',
        'From there the safe answer is usually a lob, to push the net pair back, or a low ball to the middle.',
        'Coaching points: move back early and side-on; let the ball pass you; take it as it drops, in front of you; do not turn your back on it.'
      ],
      keys: [
        { t: 0, p: { A1: [2.5, 17.2], A2: [7.3, 17.2], B1: [2.8, 7], B2: [7.2, 7.2] }, ball: { x: 7, y: 7.2, z: 1.1, ev: 'hit', by: 'B2', shot: 'hard volley' }, caption: 'The far pair hit a hard volley deep.' },
        { t: 0.7, p: { A2: [7.2, 17.8] }, ball: { x: 6.6, y: 17.6, z: 0, ev: 'bounce', arc: 0.3 }, caption: 'Do not rush it. A2 moves back side-on and lets it pass.' },
        { t: 1, p: { A2: [6.9, 18.5] }, ball: { x: 6.4, y: 20, z: 1.2, ev: 'wall', arc: 0.3 }, caption: 'The ball hits the back glass and loses pace.' },
        { t: 1.6, p: { A1: [2.6, 17.4], A2: [6.4, 18.6] }, ball: { x: 6.1, y: 18.4, z: 0.9, ev: 'hit', by: 'A2', shot: 'lob', arc: 0.2 }, caption: 'As it drops in front of A2, a calm lob over the net pair.' },
        { t: 3.4, p: { A1: [2.9, 14], A2: [7, 14], B1: [3.3, 3.8], B2: [7, 6] }, ball: { x: 2.6, y: 2.4, z: 0, ev: 'bounce', arc: 6 }, caption: 'The far pair must turn back, and you move forward.' },
        { t: 4, ball: { x: 2.3, y: 0, z: 1.4, ev: 'wall', arc: 0.6 } }
      ]
    }),
    play({
      id: 'serve-and-move-in', title: 'Serve and move to the net', level: 'Beginner', tags: ['serve', 'net', 'positioning'],
      summary: 'Serve deep into the box, then walk in behind the serve to join your partner at the net.',
      explanation: [
        'In padel the serving pair starts with an advantage: the server\'s partner is already at the net, and the server can join them.',
        'The serve is underarm, after a bounce, hit at or below the waist, diagonally into the far service box. Depth and placement matter more than speed.',
        'After serving, the server walks forward to the net while the return is on its way, so the pair hold the net together.',
        'Coaching points: aim deep, often to the receiver\'s glass or their body; move in straight after the serve; split-step as the receiver hits.'
      ],
      keys: [
        { t: 0, p: { A1: [2.8, 12.9], A2: [6.6, 17.9], B1: [2.4, 1.8], B2: [7, 7.2] }, ball: { x: 6.7, y: 17.6, z: 0, ev: 'bounce' }, caption: 'A2 serves. A1 already waits at the net.' },
        { t: 0.45, ball: { x: 6.7, y: 17.6, z: 0.7, ev: 'hit', by: 'A2', shot: 'serve', arc: 0.3 } },
        { t: 1.45, ball: { x: 3.4, y: 4.6, z: 0, ev: 'bounce', arc: 1.6 }, caption: 'The serve lands deep, diagonally, in the far box.' },
        { t: 2.05, p: { A2: [6.9, 14.6], B1: [2.6, 2.1] }, ball: { x: 2.8, y: 2.2, z: 0.9, ev: 'hit', by: 'B1', shot: 'return', arc: 0.6 }, caption: 'A2 walks in behind the serve while B1 returns.' },
        { t: 3.1, p: { A1: [3, 13], A2: [6.9, 13.1], B1: [2.8, 3], B2: [7, 7.2] }, ball: { x: 6.7, y: 13.2, z: 1, ev: 'hit', by: 'A2', shot: 'volley', arc: 1.1 }, caption: 'Now both of you hold the net. A2 volleys the return.' },
        { t: 3.9, ball: { x: 2.4, y: 5.4, z: 0, ev: 'bounce', arc: 0.3 } }
      ]
    }),
    play({
      id: 'through-the-middle', title: 'Through the middle', level: 'Beginner', tags: ['middle', 'net', 'decision'],
      summary: 'A ball down the middle makes both opponents hesitate, and narrows the angles they can use.',
      explanation: [
        'Between the two players of a pair is a space where neither is sure whose ball it is. A ball there often causes hesitation, a late swing or a clash of rackets.',
        'Playing through the middle also limits the angles open to the other pair: from the centre it is hard to find the side walls.',
        'The pair at the net should close the middle together as the ball goes there, so the return comes back into their hands.',
        'Coaching points: agree with your partner who takes middle balls (often the forehand of the player on the left side, or the player who hit last); when you play the middle, move with the ball.'
      ],
      keys: [
        { t: 0, p: { A1: [2.9, 13], A2: [7.1, 13], B1: [2.4, 2.4], B2: [7.6, 2.4] }, ball: { x: 6.9, y: 13.1, z: 1, ev: 'hit', by: 'A2', shot: 'volley' }, caption: 'A2 volleys down the middle, between the far pair.' },
        { t: 0.9, p: { A1: [3.5, 13], A2: [6.5, 13] }, ball: { x: 5, y: 4.5, z: 0, ev: 'bounce', arc: 0.8 }, caption: 'You both close the middle as the ball goes there.' },
        { t: 1.35, p: { B1: [4.2, 2.2], B2: [5.8, 2.2] }, caption: 'Whose ball is it? Both far players hesitate.' },
        { t: 1.55, p: { B1: [4.4, 1.9], B2: [6, 2.3] }, ball: { x: 4.7, y: 1.8, z: 0.7, ev: 'hit', by: 'B1', shot: 'late return', arc: 0.4 } },
        { t: 2.6, p: { A1: [4, 12.9], A2: [6, 12.9] }, ball: { x: 5.6, y: 12.9, z: 1.3, ev: 'hit', by: 'A2', shot: 'volley', arc: 1.1 }, caption: 'The weak return comes back to the middle, into A2\'s hands. Volley the angle.' },
        { t: 3.2, ball: { x: 9.3, y: 6.2, z: 0, ev: 'bounce', arc: 0.2 } },
        { t: 3.45, ball: { x: 10, y: 5.1, z: 0.6, ev: 'wall', arc: 0.15 } }
      ]
    })
  ];
  window.Padel = window.Padel || {};
  window.Padel.LIBRARY = L;
})();
