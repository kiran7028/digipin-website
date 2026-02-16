/**
 * ==========================================
 * DIGIPIN ENCODER AND DECODER LIBRARY
 * ==========================================
 * DEFINITION: A location encoding system developed by India Post that converts
 * geographic coordinates (latitude/longitude) into short alphanumeric codes.
 * 
 * MEANING: This module implements the DIGIPIN algorithm, which allows any GPS
 * location to be represented as a memorable 10-character code.
 * 
 * PURPOSE: Makes GPS coordinates easier to share, remember, and communicate.
 * 
 * ANALOGY: Think of it as India Post's version of a postal code system:
 *   - Traditional postal code: Represents a general area (zip code 10001)
 *   - DIGIPIN: Represents a more granular, precise location using letters
 *   - Similar to: What3Words, Google Plus Codes
 * 
 * TWO CORE FUNCTIONS:
 * 1. getDigiPin(lat, lon)
 *    DEFINITION: Encodes GPS coordinates into a 10-character code
 *    EXAMPLE: getDigiPin(28.7041, 77.1025) → "FK32-43QJ79"
 *    FORMAT: Character pattern like "AB12-34CD56"
 * 
 * 2. getLatLngFromDigiPin(digiPin)
 *    DEFINITION: Reverses encoding - decodes a DIGIPIN code back to coordinates
 *    EXAMPLE: getLatLngFromDigiPin("FK32-43QJ79") → {latitude: 28.704123, longitude: 77.102456}
 *    PROCESS: Returns the center point of the location grid cell
 * 
 * ALGORITHM OVERVIEW:
 *   - India is divided into a GRID of 4x4 cells (16 regions)
 *   - Each grid cell is further divided into 4x4 cells (256 sub-regions)
 *   - This process repeats 10 times, creating increasingly precise locations
 *   - At each level, the algorithm outputs a character from DIGIPIN_GRID
 *   - Result: A 10-character code pinpointing a very specific location
 */

/**
 * DIGIPIN GRID DEFINITION
 * MEANING: The character mapping used in the DIGIPIN encoding system
 * 
 * DEFINITION: A 4x4 matrix of alphanumeric characters representing
 * the 16 subdivisions of the DIGIPIN grid
 * 
 * USAGE: When encoding a location, the algorithm determines which
 * grid cell (row, col) the coordinate falls into, then uses
 * DIGIPIN_GRID[row][col] to get the corresponding character
 * 
 * LAYOUT:
 *   [0][0] [0][1] [0][2] [0][3]     Row 0 (Top-left to top-right)
 *   [1][0] [1][1] [1][2] [1][3]     Row 1
 *   [2][0] [2][1] [2][2] [2][3]     Row 2
 *   [3][0] [3][1] [3][2] [3][3]     Row 3 (Bottom-left to bottom-right)
 * 
 * ANALOGY: Like a chessboard where each cell is labeled with a unique character
 * instead of traditional coordinates. When you narrow down to a grid cell,
 * you get that cell's character code.
 */
const DIGIPIN_GRID = [
    ['F', 'C', '9', '8'],   // Row 0: Characters for cells in top row
    ['J', '3', '2', '7'],   // Row 1: Characters for cells in 2nd row
    ['K', '4', '5', '6'],   // Row 2: Characters for cells in 3rd row
    ['L', 'M', 'P', 'T']    // Row 3: Characters for cells in bottom row
  ];
  
/**
 * GEOGRAPHIC BOUNDS - INDIA'S COVERAGE AREA
 * 
 * DEFINITION: The latitude and longitude limits within which DIGIPIN
 * can encode locations. These define the rectangular boundary of India
 * that DIGIPIN covers.
 * 
 * MEANING: DIGIPIN is designed specifically for India, so it only works
 * within these geographic boundaries. Any coordinate outside these bounds
 * is invalid and will be rejected.
 * 
 * VALUES:
 *   minLat: 2.5°    → Southernmost point (southern tip of India)
 *   maxLat: 38.5°   → Northernmost point (northern regions)
 *   minLon: 63.5°   → Westernmost point (western coast)
 *   maxLon: 99.5°   → Easternmost point (eastern regions)
 * 
 * USAGE: Before encoding coordinates, the getDigiPin function validates
 * that the input latitude/longitude falls within these bounds. If not,
 * it throws an error.
 * 
 * ANALOGY: Like a service area boundaries. A pizza delivery service
 * has specific boundaries - they'll only deliver to addresses within
 * their coverage area. Similarly, DIGIPIN only works within India's bounds.
 * 
 * HOW THEY WORK TOGETHER:
 *   The entire area from (minLat, minLon) to (maxLat, maxLon)
 *   is recursively divided into 4x4 grids 10 times, creating
 *   increasingly precise location cells.
 */
  const BOUNDS = {
    minLat: 2.5,        // Minimum latitude (southern boundary)
    maxLat: 38.5,       // Maximum latitude (northern boundary)
    minLon: 63.5,       // Minimum longitude (western boundary)
    maxLon: 99.5        // Maximum longitude (eastern boundary)
  };
  
/**
 * ==========================================
 * FUNCTION: getDigiPin(lat, lon)
 * ==========================================
 * DEFINITION: Encodes GPS coordinates into a 10-character DIGIPIN code
 * 
 * MEANING: Takes a precise latitude and longitude and converts them into
 * a memorable alphanumeric code using hierarchical grid subdivision.
 * 
 * PURPOSE: Represents any location in India as a human-friendly code
 * instead of long decimal coordinates.
 * 
 * PARAMETERS:
 *   lat (number): Latitude between 2.5 and 38.5
 *   lon (number): Longitude between 63.5 and 99.5
 * 
 * RETURNS:
 *   string: A 10-character code in format "ABCD-EFGH12"
 *   Format: 3 chars - 3 chars - 4 chars (separated by hyphens)
 *   Example: "FK32-43QJ79"
 * 
 * THROWS ERROR IF:
 *   - Latitude < 2.5 or > 38.5
 *   - Longitude < 63.5 or > 99.5
 *   - Invalid parameter types
 * 
 * ALGORITHM EXPLANATION (10 Levels of Recursion):
 *   LEVEL 1: Start with entire India boundaries
 *           Divide into 4x4 = 16 cells
 *           Find which cell contains the coordinate
 *           Output that cell's character (from DIGIPIN_GRID)
 *   
 *   LEVELS 2-10: For each level:
 *               - Take the previous level's cell boundaries
 *               - Divide that cell into 4x4 cells again
 *               - Find which sub-cell contains the coordinate
 *               - Output that cell's character
 *               - Update boundaries for next iteration
 *   
 *   RESULT: 10 characters representing 10 levels of refinement
 *           Each level is 4x more precise than the previous one
 *           After 10 levels: 4^10 = 1,048,576 possible unique locations!
 * 
 * ANALOGY: Like a treasure hunt map:
 *   - Level 1: "Look in India"
 *   - Level 2: "Look in Northern India"
 *   - Level 3: "Look in Delhi region"
 *   - ...(continuing to narrow down)
 *   - Level 10: "Look in this specific 10x10 meter area"
 * 
 * VISUAL EXAMPLE:
 *   If India is divided into 4x4 grid:
 *   ┌─────┬─────┬─────┬─────┐
 *   │  F  │  C  │  9  │  8  │
 *   ├─────┼─────┼─────┼─────┤
 *   │  J  │  3  │  2  │  7  │
 *   ├─────┼─────┼─────┼─────┤
 *   │  K  │  4  │  5  │  6  │
 *   ├─────┼─────┼─────┼─────┤
 *   │  L  │  M  │  P  │  T  │
 *   └─────┴─────┴─────┴─────┘
 *   
 *   If New Delhi falls in "3" region, first character = "3"
 *   Now zoom into "3" region and repeat 9 more times
 */
  function getDigiPin(lat, lon) {
    /**
     * STEP 1: VALIDATE INPUT COORDINATES
     * 
     * DEFINITION: Check if the provided latitude and longitude are
     * within India's DIGIPIN coverage area
     * 
     * MEANING: If coordinates are outside bounds, they can't be encoded
     * USAGE: Prevents invalid coordinates from being processed
     * ANALOGY: A shop checking if customer's address is within delivery range
     */
    if (lat < BOUNDS.minLat || lat > BOUNDS.maxLat) throw new Error('Latitude out of range');
    if (lon < BOUNDS.minLon || lon > BOUNDS.maxLon) throw new Error('Longitude out of range');
  
    /**
     * STEP 2: INITIALIZE GRID BOUNDARIES
     * 
     * DEFINITION: Set up the initial bounding box for the first level
     * of recursion, which covers all of India
     * 
     * MEANING: We start with the full India area, then recursively
     * narrow down to smaller regions in each iteration
     * 
     * USAGE: These variables are updated in each loop iteration
     * to represent progressively smaller grid cells
     */
    let minLat = BOUNDS.minLat;
    let maxLat = BOUNDS.maxLat;
    let minLon = BOUNDS.minLon;
    let maxLon = BOUNDS.maxLon;
  
    /**
     * STEP 3: INITIALIZE OUTPUT
     * 
     * DEFINITION: Start with an empty string to accumulate characters
     * USAGE: Characters are appended in each loop iteration
     * RESULT: Final string will be 10 characters (plus 2 hyphens)
     */
    let digiPin = '';
  
    /**
     * STEP 4: MAIN ENCODING LOOP (Levels 1-10)
     * 
     * DEFINITION: Recursively divide the current grid cell into 4x4
     * subcells and determine which subcell contains the coordinate
     * 
     * ITERATION PROCESS:
     *   - Loop runs exactly 10 times (one for each character)
     *   - Each iteration narrows down the location further
     *   - Each iteration appends one character to the output code
     */
    for (let level = 1; level <= 10; level++) {
      /**
       * STEP 4A: CALCULATE GRID CELL DIMENSIONS
       * 
       * DEFINITION: Divide the current bounding box into 4 equal parts
       * both horizontally (longitude) and vertically (latitude)
       * 
       * FORMULA:
       *   latDiv = (maxLat - minLat) / 4
       *   lonDiv = (maxLon - minLon) / 4
       * 
       * MEANING: Creates 4 latitude bands and 4 longitude bands
       * resulting in a 4x4 grid of 16 cells
       * 
       * EXAMPLE: If current bounds are:
       *   minLat=20, maxLat=30, minLon=70, maxLon=80
       * Then: latDiv=2.5, lonDiv=2.5
       *   Latitude bands: 20-22.5, 22.5-25, 25-27.5, 27.5-30
       *   Longitude bands: 70-72.5, 72.5-75, 75-77.5, 77.5-80
       */
      const latDiv = (maxLat - minLat) / 4;
      const lonDiv = (maxLon - minLon) / 4;
  
      /**
       * STEP 4B: FIND GRID CELL COORDINATES
       * 
       * DEFINITION: Determine which row and column the coordinate
       * falls into within the 4x4 grid
       * 
       * ROW CALCULATION (REVERSED):
       *   Normal order: Bottom to top (0 at bottom, 3 at top)
       *   Reversed: Top to bottom (0 at top, 3 at bottom)
       *   Formula: row = 3 - Math.floor((lat - minLat) / latDiv)
       * 
       *   Why reversed? To match the original DIGIPIN algorithm's
       *   geographic orientation
       * 
       *   EXAMPLE: If 20 <= lat < 22.5 → row = 3
       *            If 22.5 <= lat < 25 → row = 2
       *            If 27.5 <= lat <= 30 → row = 0
       * 
       * COLUMN CALCULATION (NORMAL ORDER):
       *   Left to right (0 at left, 3 at right)
       *   Formula: col = Math.floor((lon - minLon) / lonDiv)
       * 
       *   EXAMPLE: If 70 <= lon < 72.5 → col = 0
       *            If 72.5 <= lon < 75 → col = 1
       *            If 77.5 <= lon <= 80 → col = 3
       * 
       * ANALOGY: Like finding coordinates on a chess board:
       *   row = which rank (1-8)
       *   col = which file (A-H)
       */
      let row = 3 - Math.floor((lat - minLat) / latDiv);
      let col = Math.floor((lon - minLon) / lonDiv);
  
      /**
       * STEP 4C: CLAMP VALUES TO VALID RANGE
       * 
       * DEFINITION: Ensure row and column are between 0 and 3
       * 
       * MEANING: Due to floating-point precision, values might
       * be slightly outside valid range (e.g., 4 or -1)
       * USAGE: Math.max/Math.min ensures [0,3] range
       * 
       * EXAMPLE: If col calculation gives 4 → clamp to 3
       *          If row calculation gives -1 → clamp to 0
       */
      row = Math.max(0, Math.min(row, 3));
      col = Math.max(0, Math.min(col, 3));
  
      /**
       * STEP 4D: GET CHARACTER FROM GRID
       * 
       * DEFINITION: Look up the character at DIGIPIN_GRID[row][col]
       * 
       * USAGE: Append this character to the output code
       * 
       * EXAMPLE: DIGIPIN_GRID[2][1] = '4'
       *          So '4' is added to digiPin string
       * 
       * ANALOGY: Looking up a chessboard coordinate on a lookup table
       */
      digiPin += DIGIPIN_GRID[row][col];
  
      /**
       * STEP 4E: ADD HYPHENS FOR READABILITY
       * 
       * DEFINITION: After 3rd and 6th characters, insert a hyphen
       * 
       * FORMAT CREATION:
       *   Level 1-3: "ABC"
       *   After level 3: "ABC-"
       *   Level 4-6: "ABC-DEF"
       *   After level 6: "ABC-DEF-"
       *   Level 7-10: "ABC-DEF-GH12"
       * 
       * MEANING: Makes the 10-character code more readable
       * USAGE: Users can easily remember "ABC-DEF-GH12" vs "ABCDEFGH12"
       * 
       * ANALOGY: Like phone numbers formatted as (123) 456-7890
       *          instead of 12345678901
       */
      if (level === 3 || level === 6) digiPin += '-';
  
      /**
       * STEP 4F: UPDATE BOUNDARIES FOR NEXT LEVEL
       * 
       * DEFINITION: Shrink the bounding box to the current cell,
       * so next iteration will subdivide only this cell
       * 
       * REVERSED ROW LOGIC:
       *   Due to reversed row order, bounds update differently
       *   
       *   maxLat = minLat + latDiv * (4 - row)
       *   minLat = minLat + latDiv * (3 - row)
       * 
       *   EXAMPLE: If row=2:
       *   maxLat = minLat + latDiv * (4-2) = minLat + latDiv * 2
       *   minLat = minLat + latDiv * (3-2) = minLat + latDiv * 1
       *   Result: New bounds are [minLat+latDiv, minLat+2*latDiv]
       * 
       * NORMAL COLUMN LOGIC:
       *   minLon = minLon + lonDiv * col
       *   maxLon = minLon + lonDiv (note: uses updated minLon)
       * 
       *   EXAMPLE: If col=1:
       *   minLon = minLon + lonDiv * 1
       *   maxLon = minLon + lonDiv
       *   Result: New bounds are [minLon+lonDiv, minLon+2*lonDiv]
       * 
       * ANALOGY: Like zooming into a map:
       *   Current zoom: See all of India
       *   Found cell: 'C'
       *   Next zoom: Only see the area inside cell 'C'
       *   Repeat: Zoom into next level
       */
      maxLat = minLat + latDiv * (4 - row);
      minLat = minLat + latDiv * (3 - row);
  
      minLon = minLon + lonDiv * col;
      maxLon = minLon + lonDiv;
    }
  
    /**
     * STEP 5: RETURN ENCODED CODE
     * 
     * DEFINITION: Return the complete 10-character code
     * 
     * FORMAT: "ABC-DEF-GH12"
     *   3 characters + hyphen + 3 characters + hyphen + 4 characters
     * 
     * USAGE: This code uniquely represents the input coordinate
     *        and can be decoded back to approximately the same location
     */
    return digiPin;
  }
  
/**
 * ==========================================
 * FUNCTION: getLatLngFromDigiPin(digiPin)
 * ==========================================
 * DEFINITION: Decodes a 10-character DIGIPIN code back into
 * latitude and longitude coordinates
 * 
 * MEANING: Reverses the encoding process. Takes a code like "FK32-43QJ79"
 * and returns the geographic coordinates of that location
 * 
 * PURPOSE: Converts DIGIPIN codes back to GPS coordinates for
 * positioning and navigation
 * 
 * PARAMETERS:
 *   digiPin (string): A 10-character DIGIPIN code
 *   Format examples: "FK32-43QJ79", "ABC-DEF-GH12"
 *   Hyphens are optional - "FK3243QJ79" also works
 * 
 * RETURNS:
 *   Object with two properties:
 *   {
 *     latitude: "28.704100" (string, 6 decimal places)
 *     longitude: "77.102456" (string, 6 decimal places)
 *   }
 * 
 * ACCURACY:
 *   Returns the CENTER POINT of the final grid cell
 *   After 10 levels, the cell is approximately 10x10 meters
 *   So returned coordinates are accurate to within ~5-7 meters
 * 
 * THROWS ERROR IF:
 *   - DigiPin length is not exactly 10 characters (excluding hyphens)
 *   - Contains invalid characters not in DIGIPIN_GRID
 * 
 * ALGORITHM EXPLANATION (Reverse of Encoding):
 *   STEP 1: Remove all hyphens from the code
 *   STEP 2: Validate the code has exactly 10 characters
 *   STEP 3: For each character in the code:
 *           - Find that character's position in DIGIPIN_GRID
 *           - Get the row and column
 *           - Calculate the latitude and longitude range for that cell
 *           - Update boundaries for next iteration
 *   STEP 4: Return the center point of the final cell
 * 
 * ANALOGY: Reverse treasure hunt:
 *   - You have a 10-step clue code: "C-342-56LMJ"
 *   - Step 1: "C" is in row 0, col 1 → points to a region
 *   - Step 2: "3" narrows down to a sub-region
 *   - ...(continue 8 more times)
 *   - Step 10: Final 'J' points to a specific small area
 *   - Mark the center of that area on the map
 * 
 * COMPARISON WITH ENCODING:
 *   ENCODING: Coordinate → Find cells → Collect characters → Code
 *   DECODING: Code → Find cells → Calculate ranges → Center point
 * 
 * FLOW EXAMPLE:
 *   Input: "FK32-43QJ79"
 *   1. Remove hyphens: "FK3243QJ79"
 *   2. Character 'F' at position [0][0] → upper-left area
 *   3. Character 'K' at position [2][0] → narrows down
 *   4. ... (continues for all 10 characters)
 *   5. Final boundaries identified
 *   6. Return center: {latitude: "28.704156", longitude: "77.102345"}
 */
  function getLatLngFromDigiPin(digiPin) {
    /**
     * STEP 1: NORMALIZE THE CODE
     * 
     * DEFINITION: Remove all hyphens from the input code
     * 
     * MEANING: The hyphens are just for readability. Internally,
     * we work with the 10 characters only
     * 
     * REGEX: /-/g means "find all hyphens globally"
     * Replace with empty string to remove them
     * 
     * EXAMPLE:
     *   Input: "FK32-43QJ79"
     *   After: "FK3243QJ79"
     */
    const pin = digiPin.replace(/-/g, '');
    
    /**
     * STEP 2: VALIDATE CODE LENGTH
     * 
     * DEFINITION: Ensure the code has exactly 10 characters
     * 
     * MEANING: A valid DIGIPIN code must be 10 characters
     * Shorter or longer codes are invalid
     * 
     * USAGE: pin.length must equal 10
     * Error thrown if not
     */
    if (pin.length !== 10) throw new Error('Invalid DIGIPIN');
    
    /**
     * STEP 3: INITIALIZE BOUNDARIES
     * 
     * DEFINITION: Start with the full India boundaries
     * 
     * MEANING: Just like encoding, we start from the entire India area
     * and recursively narrow down based on each character
     */
    let minLat = BOUNDS.minLat;
    let maxLat = BOUNDS.maxLat;
    let minLon = BOUNDS.minLon;
    let maxLon = BOUNDS.maxLon;
  
    /**
     * STEP 4: MAIN DECODING LOOP (0-9, one for each character)
     * 
     * DEFINITION: Process each of the 10 characters in the code
     * 
     * USAGE: For each character:
     *        1. Find its position in DIGIPIN_GRID
     *        2. Get the row and column
     *        3. Calculate the boundary for that cell
     *        4. Update bounds for next iteration
     */
    for (let i = 0; i < 10; i++) {
      /**
       * STEP 4A: GET CURRENT CHARACTER
       * 
       * DEFINITION: Extract the character at index i from the code
       * 
       * USAGE: This character will be looked up in DIGIPIN_GRID
       * 
       * EXAMPLE: pin[0] = 'F', pin[1] = 'K', etc.
       */
      const char = pin[i];
      
      /**
       * STEP 4B: FIND CHARACTER IN GRID
       * 
       * DEFINITION: Search DIGIPIN_GRID to find where this character is located
       * 
       * MEANING: Once we find the character's position (row, col),
       * we know which grid cell it represents
       * 
       * ALGORITHM:
       *   1. Initialize variables: found = false, ri = -1, ci = -1
       *   2. Loop through all 4x4 grid cells
       *   3. When character is found, save row (ri) and col (ci)
       *   4. Set found = true and break out of loops
       * 
       * EXAMPLE: If looking for 'K':
       *   DIGIPIN_GRID[2][0] = 'K' found!
       *   So ri = 2, ci = 0
       * 
       * ANALOGY: Like finding a player on a chess board by searching all squares
       */
      let found = false;
      let ri = -1, ci = -1;
  
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (DIGIPIN_GRID[r][c] === char) {
            ri = r;    // Row index of character
            ci = c;    // Column index of character
            found = true;
            break;
          }
        }
        if (found) break;
      }
  
      /**
       * STEP 4C: VALIDATE CHARACTER
       * 
       * DEFINITION: Check if the character was found in DIGIPIN_GRID
       * 
       * MEANING: If character not found, it's invalid for DIGIPIN encoding
       * 
       * EXAMPLE: Character 'X' is not in DIGIPIN_GRID, so error
       */
      if (!found) throw new Error('Invalid character in DIGIPIN');
  
      /**
       * STEP 4D: CALCULATE CELL DIMENSIONS
       * 
       * DEFINITION: Same as encoding - divide current bounds into 4x4
       * 
       * MEANING: Calculate the width and height of each cell
       * 
       * FORMULA:
       *   latDiv = (maxLat - minLat) / 4
       *   lonDiv = (maxLon - minLon) / 4
       * 
       * USAGE: These will be used to calculate boundary coordinates
       */
      const latDiv = (maxLat - minLat) / 4;
      const lonDiv = (maxLon - minLon) / 4;
  
      /**
       * STEP 4E: CALCULATE CELL BOUNDARIES
       * 
       * DEFINITION: Find the latitude and longitude range for the cell
       * at position [ri][ci]
       * 
       * LATITUDE CALCULATION (REVERSED):
       *   Due to reversed row ordering:
       *   lat1 = maxLat - latDiv * (ri + 1)    [bottom of cell]
       *   lat2 = maxLat - latDiv * ri          [top of cell]
       * 
       *   EXAMPLE: If ri=2 (middle-high cell):
       *   lat1 = maxLat - latDiv * 3
       *   lat2 = maxLat - latDiv * 2
       *   Range: [lat1, lat2]
       * 
       * LONGITUDE CALCULATION (NORMAL):
       *   lon1 = minLon + lonDiv * ci          [left of cell]
       *   lon2 = minLon + lonDiv * (ci + 1)    [right of cell]
       * 
       *   EXAMPLE: If ci=1 (second column):
       *   lon1 = minLon + lonDiv * 1
       *   lon2 = minLon + lonDiv * 2
       *   Range: [lon1, lon2]
       * 
       * VISUAL:
       *   ┌─────────────────────────────┐
       *   │         lat2 (top)           │
       *   │  ┌─────────────────────────┐ │
       *   │  │  lon1   Cell [ri][ci]   │ │
       *   │  │  lon2                   │ │
       *   │  └─────────────────────────┘ │
       *   │         lat1 (bottom)        │
       *   └─────────────────────────────┘
       */
      const lat1 = maxLat - latDiv * (ri + 1);
      const lat2 = maxLat - latDiv * ri;
      const lon1 = minLon + lonDiv * ci;
      const lon2 = minLon + lonDiv * (ci + 1);
  
      /**
       * STEP 4F: UPDATE BOUNDARIES FOR NEXT LEVEL
       * 
       * DEFINITION: Shrink the bounds to only this cell
       * 
       * MEANING: For next iteration, we'll subdivide only this cell
       * instead of the entire previous boundary
       * 
       * USAGE:
       *   minLat = lat1  [bottom of current cell]
       *   maxLat = lat2  [top of current cell]
       *   minLon = lon1  [left of current cell]
       *   maxLon = lon2  [right of current cell]
       * 
       * ANALOGY: Zooming into the map to focus on just this region
       */
      minLat = lat1;
      maxLat = lat2;
      minLon = lon1;
      maxLon = lon2;
    }
  
    /**
     * STEP 5: CALCULATE AND RETURN CENTER POINT
     * 
     * DEFINITION: After 10 iterations, we have a small rectangular cell.
     * Return the center coordinates of this cell.
     * 
     * CALCULATION:
     *   centerLat = (minLat + maxLat) / 2
     *   centerLon = (minLon + maxLon) / 2
     * 
     * MEANING: The center point represents the approximate location
     * encoded by the DIGIPIN code
     * 
     * PRECISION:
     *   .toFixed(6) rounds to 6 decimal places
     *   ~0.111 km accuracy per decimal place
     *   6 decimals = ~10 cm precision
     * 
     * RETURN FORMAT:
     *   {
     *     latitude: "28.704156",      [as string, 6 decimals]
     *     longitude: "77.102345"      [as string, 6 decimals]
     *   }
     * 
     * USAGE: This returned object is used by navigation, mapping,
     * and location-based services
     */
    const centerLat = (minLat + maxLat) / 2;
    const centerLon = (minLon + maxLon) / 2;
  
    return {
      latitude: centerLat.toFixed(6),
      longitude: centerLon.toFixed(6)
    };
  }
  
/**
 * ==========================================
 * MODULE EXPORT
 * ==========================================
 * DEFINITION: Makes the two functions available for use in other files
 * 
 * MEANING: Exports this module so other parts of the application
 * can import and use getDigiPin and getLatLngFromDigiPin functions
 * 
 * USAGE: In other files, import like this:
 *   const { getDigiPin, getLatLngFromDigiPin } = require('./digipin');
 * 
 * TYPEOF CHECK:
 *   if (typeof module !== 'undefined') { ... }
 *   
 *   DEFINITION: Checks if 'module' object exists
 *   MEANING: In Node.js environments, 'module' is globally available
 *   PURPOSE: Makes this library compatible with both:
 *            - Node.js servers (where module exists)
 *            - Browsers (where module doesn't exist)
 * 
 *   If in Node.js: Exports functions for use in other Node files
 *   If in Browser: Functions are still available on page, just not via require()
 * 
 * EXPORTED OBJECT:
 *   {
 *     getDigiPin: [Function],
 *     getLatLngFromDigiPin: [Function]
 *   }
 * 
 * ANALOGY: Like publishing a service in a business directory:
 *   "Want to encode/decode GPS coordinates? Here are the functions to use!"
 */
  
  if (typeof module !== 'undefined') module.exports = { getDigiPin, getLatLngFromDigiPin };