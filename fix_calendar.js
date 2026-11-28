const fs = require('fs');
let content = fs.readFileSync('./app/src/main/assets/index.html', 'utf-8');

const targetState = `        const [calendarMonthOffset, setCalendarMonthOffset] = useState(1);
        const nextMonthCalendar = React.useMemo(() => {
          const today = new Date();
          const nextMonth = new Date(
            today.getFullYear(),
            today.getMonth() + calendarMonthOffset,
            1,
          );
          const today = new Date();
          const nextMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            1,
          );`;
const replacementState = `        const [calendarMonthOffset, setCalendarMonthOffset] = useState(1);
        const nextMonthCalendar = React.useMemo(() => {
          const today = new Date();
          const nextMonth = new Date(
            today.getFullYear(),
            today.getMonth() + calendarMonthOffset,
            1,
          );`;

content = content.replace(targetState, replacementState);
content = content.replace(/\[calendarMonthOffset\]/g, ""); // wait, I need to add dependency to useMemo
const targetMemo = `          return { monthName, days };
        }, []);`;
const replacementMemo = `          return { monthName, days };
        }, [calendarMonthOffset]);`;
content = content.replace(targetMemo, replacementMemo);

fs.writeFileSync('./app/src/main/assets/index.html', content);
console.log("Fixed calendar memo");
