// US States: the 50 states, grouped by the Census Bureau's 4 regions and 9 divisions.
// Row: [postal code, name, capital, division id, nickname, how to find it on the map]
(function () {
  const REGIONS = ['Northeast', 'Midwest', 'South', 'West'];
  const DIVISIONS = [
    ['ne', 'New England', 'Northeast'], ['ma', 'Mid-Atlantic', 'Northeast'],
    ['enc', 'Great Lakes', 'Midwest'], ['wnc', 'Great Plains', 'Midwest'],
    ['sa', 'South Atlantic', 'South'], ['esc', 'East South Central', 'South'], ['wsc', 'West South Central', 'South'],
    ['mtn', 'Mountain', 'West'], ['pac', 'Pacific', 'West'],
  ].map(([id, name, continent]) => ({ id, name, continent }));

  const ROWS = [
    ['ct', 'Connecticut', 'Hartford', 'ne', 'Constitution State', 'Small state on Long Island Sound, between New York and Rhode Island.'],
    ['me', 'Maine', 'Augusta', 'ne', 'Pine Tree State', 'The far northeast corner. It touches only one other state, New Hampshire.'],
    ['ma', 'Massachusetts', 'Boston', 'ne', 'Bay State', 'Cape Cod is the curled arm reaching into the Atlantic.'],
    ['nh', 'New Hampshire', 'Concord', 'ne', 'Granite State', 'Narrow at the top and wide at the bottom, the reverse of Vermont next to it.'],
    ['ri', 'Rhode Island', 'Providence', 'ne', 'Ocean State', 'The smallest state, on Narragansett Bay between Connecticut and Massachusetts.'],
    ['vt', 'Vermont', 'Montpelier', 'ne', 'Green Mountain State', 'Wide at the top and narrow at the bottom, the reverse of New Hampshire. Montpelier is the smallest state capital.'],
    ['nj', 'New Jersey', 'Trenton', 'ma', 'Garden State', 'On the Atlantic between New York City and Philadelphia. The capital is Trenton, not Newark.'],
    ['ny', 'New York', 'Albany', 'ma', 'Empire State', 'Runs from New York City up to Lake Ontario and Canada. The capital is Albany.'],
    ['pa', 'Pennsylvania', 'Harrisburg', 'ma', 'Keystone State', 'A wide rectangle with a little arm up to Lake Erie. Philadelphia is in the southeast corner.'],
    ['il', 'Illinois', 'Springfield', 'enc', 'Prairie State', 'Chicago is on Lake Michigan, but the capital is Springfield. The Mississippi is its west edge.'],
    ['in', 'Indiana', 'Indianapolis', 'enc', 'Hoosier State', 'Between Illinois and Ohio, with a short shore on Lake Michigan.'],
    ['mi', 'Michigan', 'Lansing', 'enc', 'Great Lakes State', 'Two peninsulas: the mitten-shaped Lower Peninsula and the Upper Peninsula, ringed by four Great Lakes.'],
    ['oh', 'Ohio', 'Columbus', 'enc', 'Buckeye State', 'Between Indiana and Pennsylvania on Lake Erie. The Ohio River is its southern edge.'],
    ['wi', 'Wisconsin', 'Madison', 'enc', 'Badger State', 'Between Lake Michigan and Minnesota, with the Door Peninsula as a thumb.'],
    ['ia', 'Iowa', 'Des Moines', 'wnc', 'Hawkeye State', 'Between the Mississippi and Missouri rivers, below Minnesota.'],
    ['ks', 'Kansas', 'Topeka', 'wnc', 'Sunflower State', 'A rectangle in the middle of the country with a notch in its northeast corner. Nebraska above, Oklahoma below.'],
    ['mn', 'Minnesota', 'Saint Paul', 'wnc', 'North Star State', 'Upper Midwest on Lake Superior. The Northwest Angle pokes up into Canada.'],
    ['mo', 'Missouri', 'Jefferson City', 'wnc', 'Show-Me State', 'Middle of the country, with a bootheel at its southeast corner and St. Louis on its east edge.'],
    ['ne', 'Nebraska', 'Lincoln', 'wnc', 'Cornhusker State', 'Above Kansas, with a panhandle reaching west to Wyoming and Colorado.'],
    ['nd', 'North Dakota', 'Bismarck', 'wnc', 'Peace Garden State', 'The upper of the two Dakota rectangles, on the Canadian border.'],
    ['sd', 'South Dakota', 'Pierre', 'wnc', 'Mount Rushmore State', 'The lower Dakota. Mount Rushmore is in its Black Hills. Pierre is said "peer".'],
    ['de', 'Delaware', 'Dover', 'sa', 'First State', 'The second-smallest state, on the Delmarva Peninsula. First to ratify the Constitution.'],
    ['fl', 'Florida', 'Tallahassee', 'sa', 'Sunshine State', 'The southeastern peninsula, with a panhandle along the Gulf. The capital is in the panhandle.'],
    ['ga', 'Georgia', 'Atlanta', 'sa', 'Peach State', 'Above Florida, below Tennessee and the Carolinas. The largest state east of the Mississippi by land.'],
    ['md', 'Maryland', 'Annapolis', 'sa', 'Old Line State', 'Wraps around Chesapeake Bay with a thin western arm, and surrounds most of Washington, D.C.'],
    ['nc', 'North Carolina', 'Raleigh', 'sa', 'Tar Heel State', 'The longer Carolina, with the Outer Banks along its coast.'],
    ['sc', 'South Carolina', 'Columbia', 'sa', 'Palmetto State', 'The smaller Carolina, a triangle between North Carolina and Georgia.'],
    ['va', 'Virginia', 'Richmond', 'sa', 'Old Dominion', 'A wedge pointing west, below Maryland and above North Carolina, with Chesapeake Bay in the east.'],
    ['wv', 'West Virginia', 'Charleston', 'sa', 'Mountain State', 'Ragged outline with two panhandles. It split from Virginia during the Civil War.'],
    ['al', 'Alabama', 'Montgomery', 'esc', 'Yellowhammer State', 'Between Mississippi and Georgia, with a short Gulf coast at Mobile.'],
    ['ky', 'Kentucky', 'Frankfort', 'esc', 'Bluegrass State', 'South of the Ohio River, above Tennessee. The capital is Frankfort, not Louisville.'],
    ['ms', 'Mississippi', 'Jackson', 'esc', 'Magnolia State', 'East bank of the Mississippi River, west of Alabama. The two are near mirror images.'],
    ['tn', 'Tennessee', 'Nashville', 'esc', 'Volunteer State', 'Long and thin from east to west, touching eight states. Memphis in the west, Nashville in the middle.'],
    ['ar', 'Arkansas', 'Little Rock', 'wsc', 'The Natural State', 'West bank of the Mississippi, between Missouri above and Louisiana below.'],
    ['la', 'Louisiana', 'Baton Rouge', 'wsc', 'Pelican State', 'Shaped like a boot on the Gulf, with New Orleans near the Mississippi delta.'],
    ['ok', 'Oklahoma', 'Oklahoma City', 'wsc', 'Sooner State', 'Shaped like a saucepan, with a long thin panhandle to the west. Texas is below.'],
    ['tx', 'Texas', 'Austin', 'wsc', 'Lone Star State', 'The biggest state in the lower 48, on the Gulf and the Mexican border. The capital is Austin.'],
    ['az', 'Arizona', 'Phoenix', 'mtn', 'Grand Canyon State', 'The southwest corner of Four Corners, on the Mexican border east of California.'],
    ['co', 'Colorado', 'Denver', 'mtn', 'Centennial State', 'A rectangle in the Rockies, wider than tall. Wyoming above, New Mexico below.'],
    ['id', 'Idaho', 'Boise', 'mtn', 'Gem State', 'Shaped like a chair, with a thin panhandle up to Canada between Washington and Montana.'],
    ['mt', 'Montana', 'Helena', 'mtn', 'Treasure State', 'Big northern state on the Canadian border: plains in the east, Rockies in the west.'],
    ['nv', 'Nevada', 'Carson City', 'mtn', 'Silver State', 'East of California, with a slanted southwest edge. Las Vegas is in the southern tip; the capital is Carson City.'],
    ['nm', 'New Mexico', 'Santa Fe', 'mtn', 'Land of Enchantment', 'A near-square below Colorado. Santa Fe is the oldest state capital, founded in 1610.'],
    ['ut', 'Utah', 'Salt Lake City', 'mtn', 'Beehive State', 'A rectangle with a notch cut out of its northeast corner. The Great Salt Lake is in the north.'],
    ['wy', 'Wyoming', 'Cheyenne', 'mtn', 'Equality State', 'A rectangle above Colorado, home to most of Yellowstone. The state with the fewest people.'],
    ['ak', 'Alaska', 'Juneau', 'pac', 'The Last Frontier', 'By far the biggest state, northwest of Canada. Most maps draw it in a box at the bottom left.'],
    ['ca', 'California', 'Sacramento', 'pac', 'Golden State', 'The long Pacific coast state. The capital is Sacramento, not Los Angeles or San Francisco.'],
    ['hi', 'Hawaii', 'Honolulu', 'pac', 'Aloha State', 'The island chain in the Pacific, in its own box on most maps. The only state made only of islands.'],
    ['or', 'Oregon', 'Salem', 'pac', 'Beaver State', 'On the Pacific between California and Washington. The capital is Salem, not Portland.'],
    ['wa', 'Washington', 'Olympia', 'pac', 'Evergreen State', 'The northwest corner, on Puget Sound. Seattle is the biggest city, Olympia the capital.'],
  ];
  // Other names people type: the postal code (always), and a few more.
  const ALIASES = { wa: ['Washington State'], ma: ['Mass'], ri: ['Rhode Island and Providence Plantations'] };

  // States people mix up on a map, with what tells them apart.
  const LOOKALIKES = [
    [['vt', 'nh'], 'The New England twins', 'Vermont is wide at the top, New Hampshire wide at the bottom. New Hampshire touches the ocean; Vermont is landlocked.'],
    [['nd', 'sd'], 'The Dakotas', 'North Dakota is on the Canadian border. South Dakota sits on top of Nebraska.'],
    [['nc', 'sc'], 'The Carolinas', 'North Carolina is longer and reaches the Outer Banks. South Carolina is the smaller triangle above Georgia.'],
    [['co', 'wy'], 'Mountain rectangles', 'Wyoming is the upper one, below Montana. Colorado is the lower one, above New Mexico.'],
    [['ms', 'al'], 'Gulf mirror images', 'Mississippi is on the west, along the river. Alabama is on the east, next to Georgia.'],
    [['ks', 'ne'], 'Middle of the map', 'Kansas is the lower rectangle with a notch in the northeast. Nebraska is above it, with a panhandle to the west.'],
    [['va', 'wv'], 'The two Virginias', 'Virginia reaches the Atlantic. West Virginia is inland, ragged, with two panhandles.'],
    [['az', 'nm'], 'Southwest squares', 'Arizona is on the west next to California. New Mexico is on the east next to Texas.'],
    [['md', 'de'], 'Around Chesapeake Bay', 'Maryland wraps the bay and has a long western arm. Delaware is the small state on the east side of the bay.'],
    [['ia', 'mo'], 'Upper and lower Mississippi', 'Iowa is above, below Minnesota. Missouri is below, with the bootheel at the bottom.'],
    [['ar', 'la'], 'The lower Mississippi', 'Arkansas is the squarer one above. Louisiana is the boot on the Gulf.'],
    [['ct', 'ri', 'ma'], 'Southern New England', 'Massachusetts is the long one with Cape Cod. Connecticut is the bigger rectangle below it; Rhode Island the tiny one to its east.'],
  ];

  const div = Object.fromEntries(DIVISIONS.map(d => [d.id, d]));
  const STATES = ROWS.map(([id, name, capital, division, nickname, tip]) => ({
    id, name, capital, nickname, tip, aliases: [id.toUpperCase(), ...(ALIASES[id] || [])],
    subregion: division, subregionName: div[division].name, continent: div[division].continent,
  }));
  const STATE_BY_ID = Object.fromEntries(STATES.map(s => [s.id, s]));
  const GROUPS = LOOKALIKES.map(([codes, title, tip], i) => ({ id: 'us' + i, codes, title, tip }));
  window.STATEDATA = { REGIONS, DIVISIONS, STATES, STATE_BY_ID, GROUPS };
})();
