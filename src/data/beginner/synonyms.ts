/**
 * Words that mean almost the same (or that a learner could reasonably accept for each
 * other). A word is never offered as a wrong answer for another word in its cluster,
 * so only one option can be right. Use the English spelling used in words.ts.
 */
export const SYNONYM_CLUSTERS: string[][] = [
  // describing
  ['big', 'huge'], ['small', 'tiny', 'low', 'short'], ['tall', 'low'], ['happy', 'cheerful', 'delighted', 'joy'],
  ['sad', 'gloomy', 'miserable', 'sorrow', 'despair'], ['angry', 'furious', 'anger'],
  ['afraid', 'anxious', 'worried', 'nervous', 'fear', 'worry'], ['quiet', 'calm', 'shy'],
  ['beautiful', 'pretty', 'wonderful', 'perfect'], ['good', 'nice', 'wonderful', 'perfect', 'kind'],
  ['bad', 'terrible', 'ugly', 'rotten'], ['smart', 'wise', 'genius'], ['foolish', 'silly', 'crazy'],
  ['kind', 'gentle', 'generous', 'polite', 'nice'], ['rude', 'cruel', 'selfish'],
  ['cheap', 'poor'], ['rich', 'expensive', 'wealthy'], ['strange', 'unusual', 'special'],
  ['simple', 'easy'], ['hard', 'complicated', 'difficult'], ['fast', 'hurry'],
  ['hot', 'warm', 'heatwave'], ['cold', 'frost', 'winter'], ['ancient', 'old'],
  ['right', 'true', 'correct', 'exactly'], ['wrong', 'terrible'], ['loud', 'noisy'],
  ['thin', 'narrow'], ['wide', 'thick'], ['clean', 'fresh'], ['dirty', 'mud'],
  ['safe', 'ready'], ['lucky', 'rich'], ['proud', 'pride', 'confident'], ['tired', 'lazy', 'bored'],
  ['sick', 'healthy', 'disease', 'pain'], ['weak', 'fragile', 'delicate'], ['strong', 'solid'],
  ['empty', 'free'], ['full', 'crowded'], ['soft', 'smooth', 'gentle'], ['sharp', 'rough'],
  ['bright', 'shiny'], ['possible', 'impossible'], ['urgent', 'essential'],
  // actions
  ['look', 'see', 'examine', 'notice', 'search'], ['talk', 'say', 'tell', 'mention', 'describe', 'reply', 'shout', 'whisper', 'argue'],
  ['help', 'support', 'rescue', 'protect'], ['give', 'offer', 'provide', 'bring', 'send', 'share', 'show'],
  ['take', 'get', 'carry', 'lift', 'hold', 'catch'], ['buy', 'pay', 'spend', 'sell', 'exchange'],
  ['choose', 'decide', 'consider'], ['find', 'discover', 'search', 'reveal'],
  ['stop', 'prevent', 'rest', 'wait', 'stay'], ['break', 'repair', 'fix', 'cut'],
  ['walk', 'go', 'travel', 'come', 'follow', 'leave', 'arrive', 'enter', 'return', 'visit', 'run', 'hurry', 'escape'],
  ['make', 'create', 'build', 'develop', 'prepare', 'organize', 'achieve', 'bake', 'cook'],
  ['increase', 'grow', 'improve', 'plant'], ['decrease', 'lose', 'drop', 'fall'],
  ['push', 'pull', 'lead', 'turn'], ['open', 'close', 'enter', 'join'],
  ['jump', 'climb', 'throw'], ['learn', 'study', 'understand', 'teach', 'know', 'explain'],
  ['think', 'consider', 'imagine', 'wonder', 'guess', 'expect', 'hope', 'remember', 'forget'],
  ['trust', 'respect', 'agree', 'promise'], ['refuse', 'obey', 'argue', 'complain'],
  ['ask', 'wonder', 'invite'], ['laugh', 'smile', 'enjoy'], ['cry', 'sneeze', 'cough'],
  ['eat', 'taste', 'drink', 'pour'], ['wash', 'clean', 'fry'], ['wear', 'sew', 'knit', 'hang'],
  ['hide', 'disappear'], ['hear', 'listen', 'smell', 'touch'], ['write', 'draw', 'read', 'count'],
  ['like', 'want', 'need', 'enjoy'], ['win', 'succeed', 'achieve', 'survive'], ['fail', 'lose'],
  ['live', 'exist', 'survive'], ['work', 'perform'], ['pack', 'borrow'], ['apologize', 'forgive'],
  ['land', 'arrive', 'fall'], ['ride', 'drive', 'sail', 'fly', 'swim', 'travel'],
  // other
  ['soon', 'immediately', 'now', 'later', 'tonight', 'today'], ['always', 'forever', 'often', 'usually', 'sometimes', 'never', 'once', 'twice', 'again'],
  ['near', 'beside', 'around', 'within', 'inside', 'here', 'there', 'between'], ['far', 'beyond', 'outside', 'across'],
  ['above', 'over', 'up'], ['below', 'under', 'down', 'behind'], ['with', 'together', 'and'],
  ['instead', 'otherwise', 'but', 'although', 'despite', 'however', 'or'], ['because', 'therefore', 'if', 'than', 'why'],
  ['maybe', 'probably', 'certainly', 'actually', 'exactly'], ['very', 'especially', 'too', 'also', 'even', 'only', 'still', 'almost'],
  ['all', 'every', 'each', 'everyone', 'both', 'some', 'any', 'another', 'other', 'nothing', 'someone'],
  ['this', 'that', 'it'], ['I', 'we', 'you', 'he', 'she', 'they'], ['who', 'what', 'where', 'when', 'how', 'why'],
  ['before', 'after', 'during', 'already', 'finally', 'recently'], ['against', 'without'],
  // places and things
  ['house', 'home', 'room', 'bedroom', 'kitchen', 'bathroom'], ['ship', 'boat', 'sail'], ['shop', 'market', 'supermarket', 'bakery', 'pharmacy'],
  ['street', 'road', 'highway', 'intersection', 'crossing'], ['city', 'village', 'country', 'capital', 'neighborhood', 'suburb', 'downtown'],
  ['sea', 'ocean', 'lake', 'pond', 'river', 'stream', 'wave', 'tide', 'reef'], ['hill', 'mountain', 'cliff', 'valley', 'canyon'],
  ['rock', 'stone', 'brick'], ['forest', 'jungle', 'tree', 'bush'], ['field', 'meadow', 'garden', 'lawn', 'yard', 'farm', 'orchard', 'grass'],
  ['sun', 'sunrise', 'sunset', 'sunshine', 'sunny', 'day', 'light'], ['storm', 'thunder', 'lightning', 'stormy'],
  ['fog', 'mist', 'cloud', 'foggy', 'cloudy', 'humid'], ['rain', 'drizzle', 'rainy', 'hail', 'flood', 'wet', 'shower'],
  ['snow', 'ice', 'frost', 'snowy', 'glacier'], ['wind', 'windy', 'breeze', 'air'], ['dark', 'night', 'midnight', 'dusk', 'shadow'],
  ['coat', 'jacket', 'raincoat', 'sweater', 'shirt'], ['pants', 'shorts', 'jeans', 'skirt', 'dress'], ['shoe', 'boots', 'sandals', 'slippers', 'socks'],
  ['hat', 'helmet', 'mask', 'hood'], ['map', 'compass'], ['car', 'vehicle', 'taxi', 'truck', 'bus'],
  ['plane', 'helicopter', 'airport'], ['bicycle', 'motorcycle'], ['train', 'tram', 'subway', 'station'],
  ['doctor', 'surgeon', 'dentist', 'nurse', 'pharmacist', 'veterinarian'], ['teacher', 'student', 'lecture'],
  ['worker', 'builder', 'carpenter', 'plumber', 'electrician', 'mechanic', 'cleaner'], ['singer', 'composer', 'band', 'actor', 'artist', 'painter', 'writer'],
  ['police', 'guard', 'soldier', 'army', 'detective', 'lifeguard'], ['thief', 'prisoner', 'crime'],
  ['friend', 'colleague', 'neighbor', 'twin', 'brother', 'sister'], ['boss', 'manager', 'leader', 'president', 'king', 'queen', 'prince', 'princess'],
  ['stranger', 'guest', 'visitor', 'tourist', 'customer', 'passenger'], ['man', 'gentleman', 'boy', 'son', 'dad', 'uncle', 'grandpa'],
  ['woman', 'lady', 'girl', 'daughter', 'mom', 'grandma'], ['baby', 'puppy', 'kitten', 'lamb'],
  ['people', 'family', 'crowd', 'audience', 'citizen', 'team'], ['teenager', 'adult', 'young', 'elder'],
  ['cup', 'glass', 'bottle', 'jar', 'bucket', 'bowl'], ['plate', 'tray', 'pot'], ['knife', 'saw', 'axe', 'scissors', 'sword'],
  ['fork', 'spoon'], ['bed', 'mattress', 'pillow', 'blanket', 'sofa', 'stool', 'bench', 'chair'], ['roof', 'ceiling', 'attic'],
  ['wall', 'fence', 'gate', 'door', 'doorway', 'window'], ['floor', 'ground', 'carpet'], ['stairs', 'staircase', 'ladder'],
  ['bag', 'backpack', 'suitcase', 'luggage', 'wallet', 'box', 'basket'], ['money', 'coin', 'savings', 'income', 'salary', 'profit', 'price', 'discount', 'bargain'],
  ['gift', 'prize', 'medal', 'trophy'], ['picture', 'photo', 'video', 'screen', 'statue'],
  ['book', 'notebook', 'magazine', 'newspaper', 'dictionary', 'page', 'chapter'], ['song', 'melody', 'music', 'album', 'voice', 'opera', 'concert'],
  ['letter', 'message', 'email', 'envelope'], ['test', 'exam', 'question', 'answer', 'homework', 'assignment', 'lesson', 'lecture'],
  ['word', 'vocabulary', 'sentence', 'paragraph', 'grammar', 'translation', 'definition'], ['story', 'essay', 'summary', 'topic', 'title'],
  ['idea', 'theory', 'research', 'experiment'], ['game', 'match', 'race', 'marathon', 'tournament', 'football', 'basketball', 'tennis'],
  ['goal', 'score', 'penalty'], ['gym', 'training', 'yoga', 'running', 'cycling', 'skiing', 'surfing', 'wrestling', 'fencing'],
  ['sweet', 'candy', 'chocolate', 'cookie', 'cake', 'dessert', 'jam', 'honey', 'sugar', 'ice cream', 'pie', 'pancake'],
  ['meal', 'dinner', 'lunch', 'breakfast', 'snack', 'menu', 'meat'], ['soup', 'sauce', 'cream', 'oil', 'vinegar', 'mustard'],
  ['bread', 'toast', 'sandwich', 'pizza', 'pasta', 'noodles', 'dough', 'flour', 'wheat'],
  ['apple', 'pear', 'peach', 'apricot', 'plum', 'cherry', 'grape'], ['orange', 'lemon', 'mango', 'pineapple', 'melon', 'watermelon', 'coconut', 'kiwi'],
  ['potato', 'tomato', 'cucumber', 'carrot', 'onion', 'garlic', 'cabbage', 'lettuce', 'spinach', 'eggplant', 'zucchini', 'cauliflower', 'broccoli', 'vegetable', 'corn', 'beans', 'lentils'],
  ['nut', 'peanut', 'almond', 'walnut'], ['tea', 'coffee', 'milk', 'juice', 'water'],
  ['hand', 'palm', 'finger', 'thumb', 'wrist', 'arm'], ['foot', 'leg', 'knee', 'ankle', 'toe', 'heel', 'thigh'],
  ['head', 'face', 'forehead', 'skull', 'hair'], ['stomach', 'belly', 'chest', 'back', 'spine', 'rib', 'waist'],
  ['mouth', 'lip', 'tongue', 'tooth', 'jaw', 'chin', 'throat', 'cheek'], ['eye', 'eyebrow', 'eyelash', 'nose', 'ear'],
  ['blood', 'heart', 'pulse', 'vein', 'artery'], ['hospital', 'clinic', 'pharmacy', 'medicine', 'surgery'],
  ['school', 'class', 'college', 'university'], ['library', 'museum', 'exhibition'], ['palace', 'castle', 'tower', 'temple', 'church', 'mosque', 'synagogue', 'monument'],
  ['prison', 'court'], ['week', 'weekend', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ['hour', 'minute', 'second', 'moment'], ['year', 'decade', 'century', 'era', 'period', 'annual', 'millennium'], ['winter', 'summer', 'spring', 'autumn'],
  ['morning', 'noon', 'evening', 'dawn', 'dusk'], ['holiday', 'birthday', 'anniversary'],
  ['law', 'rule', 'justice', 'duty'], ['war', 'victory', 'defeat'], ['peace', 'freedom'], ['culture', 'tradition', 'religion', 'society'],
  ['government', 'election'], ['internet', 'website', 'app', 'software', 'file', 'download', 'password'],
  ['tool', 'hammer', 'saw', 'drill', 'screw', 'shovel', 'axe'], ['bulb', 'lamp', 'candle', 'flashlight'],
  ['rope', 'chain', 'thread', 'cable', 'wire'], ['glue', 'tape'], ['wool', 'cotton', 'silk', 'fabric', 'leather'],
  ['planet', 'galaxy', 'space', 'comet', 'eclipse', 'moon', 'star', 'earth'], ['volcano', 'earthquake', 'flood', 'drought'],
  ['dog', 'puppy', 'wolf', 'fox'], ['cat', 'kitten', 'tiger', 'cheetah', 'lion'], ['bird', 'eagle', 'owl', 'hawk', 'swan', 'ostrich', 'peacock', 'stork', 'pigeon', 'parrot', 'goose', 'duck', 'chicken', 'rooster'],
  ['fish', 'shark', 'dolphin', 'whale', 'octopus', 'jellyfish', 'lobster', 'crab'], ['ant', 'bee', 'bug', 'beetle', 'spider', 'mosquito', 'caterpillar', 'butterfly', 'worm', 'snail', 'scorpion'],
  ['snake', 'lizard', 'crocodile', 'turtle', 'frog'], ['horse', 'donkey', 'zebra', 'camel', 'cow', 'goat', 'sheep', 'pig', 'lamb'],
  ['mouse', 'squirrel', 'hedgehog', 'beaver', 'rabbit'], ['monkey', 'gorilla', 'chimpanzee'], ['elephant', 'rhinoceros', 'hippo', 'giraffe'],
  ['red', 'crimson'], ['blue', 'turquoise', 'navy'], ['gray', 'silver'], ['gold', 'yellow', 'beige', 'brown'], ['purple', 'pink'],
  ['one', 'first'], ['two', 'second', 'twice', 'pair', 'double'], ['three', 'third'], ['half', 'quarter', 'fraction', 'percent'], ['hundred', 'thousand', 'million', 'billion'],
  ['number', 'amount', 'total', 'average'], ['yes', 'hello'], ['no', 'not'], ['hello', 'goodbye'], ['please', 'thanks', 'sorry'],
  ['feel', 'feelings'], ['hunger', 'hungry', 'thirsty'], ['excited', 'surprised', 'curiosity', 'curious'], ['ashamed', 'embarrassed', 'guilt'],
  ['disappointed', 'sorrow', 'sad', 'miserable', 'despair', 'ashamed'], ['fat', 'thick', 'big'], ['jealous', 'envy'], ['lonely', 'homesick'], ['relieved', 'calm'],
];

const byWord = new Map<string, Set<string>>();
for (const cluster of SYNONYM_CLUSTERS) {
  for (const a of cluster) {
    const set = byWord.get(a) ?? new Set<string>();
    for (const b of cluster) if (b !== a) set.add(b);
    byWord.set(a, set);
  }
}

/** True when `other` must not be offered as a wrong answer for `word`. */
export function areTooSimilar(word: string, other: string): boolean {
  return byWord.get(word)?.has(other) ?? false;
}
