// Jimenez, Graciella Mhervie D. 
// 6IMODSIM CS301
// Activity 1

// This JavaScript file makes my digital clock model work.
// The simulation here is the time changing every second.

// A list of all the month names, like JANUARY, FEBRUARY, etc.
const MONTH_NAMES = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
];
// A list of all the day names, like SUNDAY, MONDAY, etc.
const DAY_NAMES = [
    "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"
];

// I'm getting a reference to each part of the clock in my HTML
// Helps me update them later
const hourElement = document.getElementById('hours');
const minuteElement = document.getElementById('minutes');
const secondElement = document.getElementById('seconds');
const ampmElement = document.getElementById('ampm');
const monthElement = document.getElementById('month');
const dayOfMonthElement = document.getElementById('dayOfMonth');
const yearElement = document.getElementById('year');
const dayOfWeekElement = document.getElementById('dayOfWeek');

// This function is the main brain of the clock, it figures out the time and shows it
function updateClock() {
    // Get the exact current time right now
    const now = new Date();

    // Pull out the hours, minutes, and seconds from the current time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Figure out if it's AM or PM, and change the hours to 12-hour format
    const ampm = hours >= 12 ? 'PM' : 'AM'; // If hours are 12 or more, it's PM, otherwise AM
    hours = hours % 12 || 12; // Converts 24-hour to 12-hour. If it's 0 (midnight), make it 12.

    // This function adds a 0 in front of numbers less than 10 
    const padZero = num => num < 10 ? '0' + num : num;
    
    // Apply the 0 padding to make hours, minutes, and seconds always two digits
    hours = padZero(hours);
    minutes = padZero(minutes);
    seconds = padZero(seconds);

    // Put the updated time into the HTML elements
    hourElement.textContent = hours;
    minuteElement.textContent = minutes;
    secondElement.textContent = seconds;
    ampmElement.textContent = ampm;

    // Get the current month, day of the month, year, and day of the week
    const month = MONTH_NAMES[now.getMonth()]; // Get the month name from my list
    const dayOfMonth = now.getDate();
    const year = now.getFullYear();
    const dayOfWeek = DAY_NAMES[now.getDay()]; // Get the day name from my list

    // Put the updated date into the HTML elements
    monthElement.textContent = month;
    dayOfMonthElement.textContent = dayOfMonth;
    yearElement.textContent = year;
    dayOfWeekElement.textContent = dayOfWeek;
}

// Run the updateClock function once right away so the clock shows up immediately
updateClock();

// Set the clock to update itself every 1 second
setInterval(updateClock, 1000);