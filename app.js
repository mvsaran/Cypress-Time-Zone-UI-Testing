function updateTime() {
    const now = new Date();
    
    // Display full date and time string
    const timeString = now.toString();
    
    // Extract timezone info specifically if possible, though toString() usually has it.
    // We can also use Intl.DateTimeFormat for a cleaner separate timezone name if needed.
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    document.getElementById('time-display').textContent = timeString;
    document.getElementById('timezone-display').textContent = `Detected Time Zone: ${timeZone}`;
}

// Update immediately and then every second
updateTime();
setInterval(updateTime, 1000);
