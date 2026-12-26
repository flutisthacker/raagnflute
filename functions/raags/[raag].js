const staticData={
          id: 'c-{name}',
          name: '{name}',
          altNames: ['{name}'],
          script: ' मायामालवगौला',
          tradition: 'Carnatic',
          classification: '15th Melakarta (Agni Chakra)',
          jati: 'Sampurna – Sampurna',
          aroh: "S R1 G3 M1 P D1 N3 S'",
          avroh: "S' N3 D1 P M1 G3 R1 S",
          vadi: 'G3 (Jiva Swara)',
          samvadi: 'N3 (Jiva Swara)',
          varjya: 'None (Janaka Melakarta)',
          nyas: 'S, G3, P, D1',
          pakad: 'S R1 G3 M1 P, D1 N3 S\', N3 D1 P M1 G3 R1 S',
          chalan: "S R1 G3 M1 P D1 N3 S', S' N3 D1 P M1 G3 R1 S",
          praharId: 1,
          timeLabel: 'Dawn / Morning (Auspicious Beginning Raga)',
          season: '',
          mood: '',
          difficulty: 'Beginner',
          popularity: 0,
          history: '',
          composers: '',
          compositions: [
            { type: '', title: '', tala: 'Malahari', laya: '', lyrics: '', notation: "", note: '' }
          ],
          related: [],
          references: ''
}
export async function onRequest(context) {
      return new Response(JSON.stringify(staticData));
}
