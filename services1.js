const cities = ["Hyderabad","Vishakapatnam","Vijayawada","Chennai","Bengaluru"];

const baseRoutes = [
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Sleeper", distance:620, durationHours:10, dep:"19:00", price:800, rating:4.1, offer:"8% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Seater", distance:620, durationHours:10, dep:"20:30", price:600, rating:4.0, offer:"6% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Orange Travels", type:"AC Sleeper", distance:620, durationHours:9, dep:"20:00", price:900, rating:3.0, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Orange Travels", type:"NonAC Seater", distance:620, durationHours:10, dep:"19:30", price:900, rating:3.5, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Zingbus Plus", type:"AC Sleeper", distance:620, durationHours:9, dep:"21:00", price:900, rating:4.1, offer:"8% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"21:30", price:800, rating:4.5, offer:"10% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:620, durationHours:10, dep:"22:30", price:850, rating:4.7, offer:"8% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"NonAC Seater", distance:620, durationHours:10, dep:"23:00", price:850, rating:4.2, offer:"10% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Kaveri Travels", type:"AC Sleeper", distance:620, durationHours:9, dep:"23:40", price:900, rating:4.4, offer:"8% OFF" },
    { from:"Hyderabad", to:"Vishakapatnam", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"22:45", price:900, rating:4.6, offer:"7% OFF" },

    { from:"Hyderabad", to:"Vijayawada", operator:"Kaveri Travels", type:"AC Sleeper", distance:275, durationHours:4, dep:"06:00", price:480, rating:4.1, offer:"10% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Kaveri Travels", type:"NonAC Seater", distance:275, durationHours:5, dep:"06:30", price:580, rating:4.2, offer:"9% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Vikram Travels", type:"NonAC Seater", distance:275, durationHours:5, dep:"07:00", price:500, rating:4.4, offer:"9% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Vikram Travels", type:"AC Sleeper", distance:275, durationHours:4, dep:"07:30", price:550, rating:4.6, offer:"8% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Orange Travels", type:"NonAC Seater", distance:275, durationHours:6, dep:"08:00", price:380, rating:4.8, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Orange Travels", type:"AC Seater", distance:275, durationHours:4, dep:"08:30", price:600, rating:4.9, offer:"6% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Zingbus Plus", type:"AC Sleeper", distance:275, durationHours:6, dep:"09:00", price:420, rating:3.1, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:275, durationHours:4, dep:"09:30", price:590, rating:3.1, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"IntrCity SmartBus", type:"AC Seater", distance:275, durationHours:5, dep:"10:30", price:540, rating:4.9, offer:"7% OFF" },
    { from:"Hyderabad", to:"Vijayawada", operator:"IntrCity SmartBus", type:"NonAC Seater", distance:275, durationHours:4, dep:"10:00", price:580, rating:4.1, offer:"7% OFF" },

    { from:"Hyderabad", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:630, durationHours:10, dep:"21:00", price:750, rating:4.5, offer:"10% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:630, durationHours:9, dep:"21:30", price:850, rating:4.3, offer:"9% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Vikram Travels", type:"AC Seater", distance:630, durationHours:9, dep:"22:00", price:700, rating:4.8, offer:"8% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Vikram Travels", type:"Non-AC Seater", distance:630, durationHours:8, dep:"22:30", price:720, rating:4.7, offer:"7% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Orange Travels", type:"AC Sleeper", distance:630, durationHours:7, dep:"20:00", price:670, rating:4.3, offer:"6% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Orange Travels", type:"Non-AC Sleeper", distance:630, durationHours:7, dep:"20:30", price:650, rating:4.2, offer:"7% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"IntrCity SmartBus", type:"AC Seater", distance:630, durationHours:6, dep:"23:00", price:600, rating:3.5, offer:"7% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:630, durationHours:8, dep:"23:30", price:750, rating:3.5, offer:"8% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Kaveri Travels", type:"AC Sleeper", distance:630, durationHours:10, dep:"22:40", price:550, rating:3.7, offer:"9% OFF" },
    { from:"Hyderabad", to:"Chennai", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:630, durationHours:9, dep:"21:40", price:760, rating:4.7, offer:"7% OFF" },

    { from:"Hyderabad", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Seater", distance:570, durationHours:9, dep:"22:00", price:750, rating:4.3, offer:"10% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:570, durationHours:8, dep:"21:00", price:850, rating:3.8, offer:"9% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Vikram Travels", type:"AC Sleeper", distance:570, durationHours:7, dep:"20:00", price:850, rating:3.3, offer:"8% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:570, durationHours:9, dep:"23:00", price:750, rating:3.3, offer:"7% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Orange Travels", type:"AC Seater", distance:570, durationHours:9, dep:"23:50", price:750, rating:4.3, offer:"6% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Orange Travels", type:"Non-AC Seater", distance:570, durationHours:7, dep:"23:30", price:800, rating:4.5, offer:"4% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Zingbus Plus", type:"AC Sleeper", distance:570, durationHours:6, dep:"22:30", price:850, rating:4.7, offer:"1% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:570, durationHours:8, dep:"21:30", price:850, rating:4.6, offer:"3% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Kaveri Travels", type:"AC Seater", distance:570, durationHours:8, dep:"20:20", price:700, rating:4.1, offer:"5% OFF" },
    { from:"Hyderabad", to:"Bengaluru", operator:"Kaveri Travels", type:"Non-AC Seater", distance:570, durationHours:9, dep:"22:40", price:750, rating:4.3, offer:"7% OFF" },



    { from:"Vishakapatnam", to:"Hyderabad", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"19:30", price:750, rating:4.5, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Vikram Travels", type:"AC Sleeper", distance:620, durationHours:8, dep:"18:30", price:700, rating:4.3, offer:"6% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Orange Travels", type:"AC Seater", distance:620, durationHours:6, dep:"19:00",   price:800, rating:4.2, offer:"4% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Orange Travels", type:"Non-AC Seater", distance:620, durationHours:7, dep:"18:00", price:800, rating:4.1, offer:"2% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"18:40", price:850, rating:4.8, offer:"1% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Kaveri Travels", type:"AC Sleeper", distance:620, durationHours:7, dep:"20:30", price:900, rating:4.6, offer:"9% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Zingbus Plus", type:"Non-AC Seater", distance:620, durationHours:9, dep:"20:00", price:950, rating:4.7, offer:"6% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"Zingbus Plus", type:"AC Seater", distance:620, durationHours:10, dep:"20:10", price:700, rating:4.3, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"21:30", price:750, rating:4.2, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Hyderabad", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:620, durationHours:8, dep:"21:00", price:800, rating:4.1, offer:"6% OFF" },

    { from:"Vishakapatnam", to:"Vijayawada", operator:"Orange Travels", type:"Non-AC Seater", distance:350, durationHours:7, dep:"06:00", price:600, rating:4.2, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Orange Travels", type:"AC Seater", distance:350, durationHours:8, dep:"06:40", price:630, rating:4.7, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:350, durationHours:7, dep:"07:00", price:630, rating:4.7, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Vikram Travels", type:"AC Sleeper", distance:350, durationHours:8, dep:"07:40", price:650, rating:4.6, offer:"2% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Kaveri Travels", type:"AC Seater", distance:350, durationHours:7, dep:"08:00", price:670, rating:4.5, offer:"1% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Kaveri Travels", type:"Non-AC Seater", distance:350, durationHours:8, dep:"08:40", price:680, rating:4.7, offer:"2% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Zingbus Plus", type:"AC Sleeper", distance:350, durationHours:7, dep:"09:00", price:600, rating:4.3, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:350, durationHours:8, dep:"09:40", price:600, rating:4.2, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"IntrCity SmartBus", type:"AC Seater", distance:350, durationHours:7, dep:"10:00", price:620, rating:4.1, offer:"9% OFF" },
    { from:"Vishakapatnam", to:"Vijayawada", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:350, durationHours:8, dep:"10:40", price:600, rating:4.2, offer:"9% OFF" },


    { from:"Vishakapatnam", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:800, durationHours:12, dep:"18:00", price:1100, rating:4.5, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:800, durationHours:11, dep:"18:30", price:1200, rating:4.5, offer:"6% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Vikram Travels", type:"AC Seater", distance:800, durationHours:10, dep:"19:00", price:2100, rating:4.5, offer:"6% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Vikram Travels", type:"Non-AC Seater", distance:800, durationHours:10, dep:"19:30", price:2300, rating:4.5, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Orange Travels", type:"AC Sleeper", distance:800, durationHours:11, dep:"20:00", price:900, rating:4.5, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Orange Travels", type:"Non-AC Sleeper", distance:800, durationHours:12, dep:"20:30", price:950, rating:4.5, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Kaveri Travels", type:"AC Seater", distance:800, durationHours:12, dep:"21:00", price:1200, rating:4.5, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"Kaveri Travels", type:"Non-AC Seater", distance:800, durationHours:11, dep:"21:30", price:1230, rating:4.5, offer:"7% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:800, durationHours:10, dep:"22:00", price:2100, rating:4.5, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Chennai", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:800, durationHours:11, dep:"22:30", price:2200, rating:4.5, offer:"9% OFF" },

    { from:"Vishakapatnam", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:1050, durationHours:15, dep:"17:00", price:1200, rating:4.7, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:1050, durationHours:16, dep:"17:30", price:1200, rating:4.5, offer:"8% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Vikram Travels", type:"Non-AC Seater", distance:1050, durationHours:15, dep:"18:00", price:1100, rating:4.7, offer:"9% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Vikram Travels", type:"AC Seater", distance:1050, durationHours:17, dep:"18:40", price:1130, rating:4.4, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Orange Travels", type:"Non-AC Sleeper", distance:1050, durationHours:15, dep:"20:00", price:1400, rating:4.3, offer:"6% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Orange Travels", type:"AC Sleeper", distance:1050, durationHours:16, dep:"19:00", price:1400, rating:4.3, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Kaveri Travels", type:"Non-AC Seater", distance:1050, durationHours:17, dep:"20:30", price:1230, rating:4.1, offer:"5% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Kaveri Travels", type:"AC Seater", distance:1050, durationHours:16, dep:"19:30", price:1200, rating:4.1, offer:"10% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:1050, durationHours:15, dep:"19:40", price:1230, rating:4.2, offer:"9% OFF" },
    { from:"Vishakapatnam", to:"Bengaluru", operator:"Zingbus Plus", type:"AC Sleeper", distance:1050, durationHours:17, dep:"19:30", price:1330, rating:4.2, offer:"6% OFF" },


    { from:"Vijayawada", to:"Hyderabad", operator:"Kaveri Travels", type:"AC Seater", distance:275, durationHours:5, dep:"06:30", price:420, rating:4.1, offer:"7% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Kaveri Travels", type:"Non-AC Seater", distance:275, durationHours:6, dep:"07:30", price:440, rating:4.0, offer:"9% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Vikram Travels", type:"AC Sleeper", distance:275, durationHours:7, dep:"06:00", price:480, rating:4.2, offer:"2% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:275, durationHours:5, dep:"07:00", price:480, rating:4.3, offer:"4% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Orange Travels", type:"AC Seater", distance:275, durationHours:5, dep:"08:30", price:520, rating:4.4, offer:"6% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Orange Travels", type:"Non-AC Seater", distance:275, durationHours:6, dep:"08:00", price:520, rating:4.5, offer:"7% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:275, durationHours:6, dep:"09:30", price:540, rating:4.7, offer:"6% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:275, durationHours:5, dep:"09:00", price:520, rating:4.2, offer:"6% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Zingbus Plus", type:"AC Seater", distance:275, durationHours:7, dep:"10:30", price:620, rating:4.3, offer:"7% OFF" },
    { from:"Vijayawada", to:"Hyderabad", operator:"Zingbus Plus", type:"Non-AC Seater", distance:275, durationHours:5, dep:"10:00", price:620, rating:4.1, offer:"7% OFF" },

    { from:"Vijayawada", to:"Vishakapatnam", operator:"Orange Travels", type:"Non-AC Seater", distance:350, durationHours:7, dep:"08:00", price:490, rating:4.5, offer:"7% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Orange Travels", type:"AC Seater", distance:350, durationHours:6, dep:"08:30", price:500, rating:4.3, offer:"8% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:350, durationHours:5, dep:"09:00", price:550, rating:4.4, offer:"10% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Kaveri Travels", type:"AC Sleeper", distance:350, durationHours:6, dep:"09:30", price:600, rating:4.2, offer:"8% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:350, durationHours:7, dep:"10:00", price:650, rating:4.1, offer:"8% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"AC Seater", distance:350, durationHours:7, dep:"11:00", price:490, rating:4.0, offer:"3% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:350, durationHours:8, dep:"10:30", price:420, rating:4.5, offer:"2% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Zingbus Plus", type:"AC Sleeper", distance:350, durationHours:8, dep:"11:30", price:490, rating:4.8, offer:"2% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Vikram Travels", type:"Non-AC Seater", distance:350, durationHours:9, dep:"12:00", price:430, rating:4.2, offer:"8% OFF" },
    { from:"Vijayawada", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Seater", distance:350, durationHours:9, dep:"12:40", price:410, rating:4.2, offer:"0% OFF" },



    { from:"Vijayawada", to:"Chennai", operator:"Zingbus Plus", type:"AC Sleeper", distance:440, durationHours:6, dep:"22:00", price:780, rating:4.3, offer:"10% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:440, durationHours:5, dep:"22:30", price:680, rating:3.3, offer:"9% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Kaveri Travels", type:"AC Seater", distance:440, durationHours:6, dep:"22:40", price:780, rating:4.3, offer:"8% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Kaveri Travels", type:"Non-AC Seater", distance:440, durationHours:6, dep:"22:10", price:680, rating:2.3, offer:"3% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:440, durationHours:7, dep:"22:20", price:780, rating:3.3, offer:"7% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:440, durationHours:7, dep:"21:00", price:760, rating:4.3, offer:"8% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Orange Travels", type:"AC Seater", distance:440, durationHours:6, dep:"21:40", price:780, rating:3.7, offer:"4% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Orange Travels", type:"Non-AC Seater", distance:440, durationHours:5, dep:"21:30", price:800, rating:4.5, offer:"5% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Vikram Travels", type:"AC Sleeper", distance:440, durationHours:6, dep:"20:00", price:880, rating:3.3, offer:"7% OFF" },
    { from:"Vijayawada", to:"Chennai", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:440, durationHours:7, dep:"20:30", price:780, rating:4.5, offer:"6% OFF" },

    { from:"Vijayawada", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:620, durationHours:7, dep:"21:00", price:700, rating:4.1, offer:"9% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Seater", distance:620, durationHours:8, dep:"21:30", price:720, rating:4.2, offer:"5% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:620, durationHours:8, dep:"22:00", price:600, rating:4.5, offer:"9% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Kaveri Travels", type:"AC Sleeper", distance:620, durationHours:7, dep:"22:30", price:750, rating:4.8, offer:"6% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Orange Travels", type:"Non-AC Seater", distance:620, durationHours:7, dep:"23:00", price:700, rating:4.7, offer:"9% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Orange Travels", type:"AC Seater", distance:620, durationHours:7, dep:"23:30", price:700, rating:4.3, offer:"9% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"20:00", price:850, rating:4.5, offer:"7% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"Zingbus Plus", type:"AC Sleeper", distance:620, durationHours:8, dep:"20:30", price:800, rating:4.4, offer:"9% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:620, durationHours:8, dep:"21:50", price:900, rating:4.2, offer:"8% OFF" },
    { from:"Vijayawada", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Seater", distance:620, durationHours:7, dep:"21:30", price:900, rating:4.1, offer:"9% OFF" },


    { from:"Chennai", to:"Hyderabad", operator:"Vikram Travels", type:"AC Sleeper", distance:630, durationHours:10, dep:"20:00", price:800, rating:4.2, offer:"3% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:630, durationHours:9, dep:"20:20", price:850, rating:4.3, offer:"4% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Kaveri Travels", type:"AC Seater", distance:630, durationHours:9, dep:"20:40", price:900, rating:4.8, offer:"2% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Kaveri Travels", type:"Non-AC Seater", distance:630, durationHours:10, dep:"21:20", price:920, rating:4.7, offer:"9% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Zingbus Plus", type:"AC Sleeper", distance:630, durationHours:10, dep:"21:40", price:980, rating:4.3, offer:"10% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:630, durationHours:9, dep:"21:40", price:935, rating:4.2, offer:"8% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Orange Travels", type:"AC Seater", distance:630, durationHours:10, dep:"22:00", price:800, rating:4.1, offer:"6% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"Orange Travels", type:"Non-AC Seater", distance:630, durationHours:9, dep:"22:20", price:810, rating:4.2, offer:"4% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:630, durationHours:9, dep:"22:40", price:830, rating:4.3, offer:"2% OFF" },
    { from:"Chennai", to:"Hyderabad", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:630, durationHours:10, dep:"23:00", price:800, rating:4.4, offer:"9% OFF" },


    { from:"Chennai", to:"Vishakapatnam", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:800, durationHours:12, dep:"17:30", price:1050, rating:4.1, offer:"9% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Kaveri Travels", type:"AC Sleeper", distance:800, durationHours:11, dep:"17:00", price:1050, rating:4.0, offer:"7% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Zingbus Plus", type:"Non-AC Seater", distance:800, durationHours:10, dep:"18:30", price:1000, rating:4.6, offer:"1% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Zingbus Plus", type:"AC Seater", distance:800, durationHours:11, dep:"19:30", price:1200, rating:4.6, offer:"7% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:800, durationHours:12, dep:"18:00", price:1052, rating:4.3, offer:"2% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Sleeper", distance:800, durationHours:11, dep:"19:00", price:1050, rating:4.2, offer:"7% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Orange Travels", type:"Non-AC Seater", distance:800, durationHours:11, dep:"20:30", price:1000, rating:4.6, offer:"7% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"Orange Travels", type:"AC Seater", distance:800, durationHours:12, dep:"21:30", price:1050, rating:4.6, offer:"6% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:800, durationHours:12, dep:"20:00", price:1050, rating:4.4, offer:"7% OFF" },
    { from:"Chennai", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:800, durationHours:10, dep:"21:00", price:1000, rating:4.0, offer:"9% OFF" },


    { from:"Chennai", to:"Vijayawada", operator:"Orange Travels", type:"AC Seater", distance:440, durationHours:8, dep:"21:00", price:700, rating:4.1, offer:"15% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Orange Travels", type:"Non-AC Seater", distance:440, durationHours:7, dep:"21:30", price:720, rating:4.2, offer:"10% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Kaveri Travels", type:"AC Sleeper", distance:440, durationHours:8, dep:"21:45", price:700, rating:4.6, offer:"15% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:440, durationHours:9, dep:"22:00", price:740, rating:4.4, offer:"10% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Zingbus Plus", type:"AC Seater", distance:440, durationHours:8, dep:"22:30", price:700, rating:4.6, offer:"5% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Zingbus Plus", type:"Non-AC Seater", distance:440, durationHours:10, dep:"23:30", price:780, rating:4.0, offer:"10% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Vikram Travels", type:"AC Sleeper", distance:440, durationHours:8, dep:"23:00", price:700, rating:4.6, offer:"9% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:440, durationHours:9, dep:"23:40", price:710, rating:4.1, offer:"8% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"IntrCity SmartBus", type:"AC Seater", distance:440, durationHours:8, dep:"22:40", price:700, rating:4.2, offer:"7% OFF" },
    { from:"Chennai", to:"Vijayawada", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:440, durationHours:7, dep:"23:45", price:780, rating:4.6, offer:"4% OFF" },

    { from:"Chennai", to:"Bengaluru", operator:"Zingbus Plus", type:"Non-AC Seater", distance:340, durationHours:6, dep:"07:00", price:600, rating:4.2, offer:"8% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Zingbus Plus", type:"AC Seater", distance:340, durationHours:7, dep:"07:30", price:700, 
      rating:3.1, offer:"7% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:340, durationHours:5, dep:"08:00", price:650, rating:4.2, offer:"2% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Kaveri Travels", type:"AC Sleeper", distance:340, durationHours:6, dep:"09:00", price:600, rating:4.7, offer:"3% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Vikram Travels", type:"Non-AC Seater", distance:340, durationHours:6, dep:"10:00", price:700, rating:4.5, offer:"4% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Vikram Travels", type:"AC Seater", distance:340, durationHours:7, dep:"09:30", price:650,
       rating:3.2, offer:"6% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Orange Travels", type:"Non-AC Sleeper", distance:340, durationHours:6, dep:"10:30", price:700, rating:4.3, offer:"9% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"Orange Travels", type:"AC Sleeper", distance:340, durationHours:7, dep:"08:30", price:560, rating:4.1, offer:"7% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:340, durationHours:6, dep:"09:10", price:760, rating:4.6, offer:"10% OFF" },
    { from:"Chennai", to:"Bengaluru", operator:"IntrCity SmartBus", type:"AC Seater", distance:340, durationHours:7, dep:"09:45", price:800, rating:4.8, offer:"7% OFF" },



    { from:"Bengaluru", to:"Hyderabad", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:570, durationHours:10, dep:"22:00", price:850, rating:4.3, offer:"10% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:570, durationHours:9, dep:"22:30", price:800, rating:4.1, offer:"12% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Vikram Travels", type:"AC Seater", distance:570, durationHours:11, dep:"21:00", price:900, rating:4.2, offer:"15% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Vikram Travels", type:"Non-AC Seater", distance:570, durationHours:11, dep:"21:40", price:850, rating:4.6, offer:"10% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Orange Travels", type:"AC Sleeper", distance:570, durationHours:9, dep:"23:00", price:950, rating:4.5, offer:"13% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Orange Travels", type:"Non-AC Sleeper", distance:570, durationHours:10, dep:"23:30", price:800, rating:4.9, offer:"20% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Kaveri Travels", type:"AC Seater", distance:570, durationHours:10, dep:"23:50", price:820, rating:4.1, offer:"22% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Kaveri Travels", type:"Non-AC Seater", distance:570, durationHours:12, dep:"22:00", price:850, rating:3.3, offer:"32% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Zingbus Plus", type:"AC Sleeper", distance:570, durationHours:10, dep:"21:40", price:830, rating:3.5, offer:"9% OFF" },
    { from:"Bengaluru", to:"Hyderabad", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:570, durationHours:9, dep:"21:00", price:800, rating:3.7, offer:"10% OFF" },

    { from:"Bengaluru", to:"Vishakapatnam", operator:"Vikram Travels", type:"Non-AC Sleeper", distance:1050, durationHours:16, dep:"16:00", price:1050, rating:4.3, offer:"8% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Vikram Travels", type:"AC Sleeper", distance:1050, durationHours:18, dep:"19:00", price:1150, rating:4.1, offer:"9% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"Non-AC Seater", distance:1050, durationHours:15, dep:"16:30", price:1050, rating:3.3, offer:"7% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"IntrCity SmartBus", type:"AC Seater", distance:1050, durationHours:17, dep:"19:30", price:1250, rating:4.2, offer:"19% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Orange Travels", type:"Non-AC Sleeper", distance:1050, durationHours:15, dep:"16:00", price:1000, rating:4.1, offer:"8% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Orange Travels", type:"AC Sleeper", distance:1050, durationHours:16, dep:"17:00", price:1200, rating:4.9, offer:"25% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Kaveri Travels", type:"Non-AC Seater", distance:1050, durationHours:17, dep:"18:00", price:1000, rating:3.3, offer:"8% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Kaveri Travels", type:"AC Seater", distance:1050, durationHours:16, dep:"17:30",
       price:1250, rating:3.1, offer:"30% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Zingbus Plus", type:"Non-AC Sleeper", distance:1050, durationHours:18, dep:"18:30", price:1350, rating:4.0, offer:"15% OFF" },
    { from:"Bengaluru", to:"Vishakapatnam", operator:"Zingbus Plus", type:"AC Sleeper", distance:1050, durationHours:16, dep:"20:00",
       price:1060, rating:4.8, offer:"2% OFF" },


    { from:"Bengaluru", to:"Vijayawada", operator:"Kaveri Travels", type:"AC Seater", distance:620, durationHours:9, dep:"21:30", price:790, rating:4.4, offer:"8% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Kaveri Travels", type:"Non-AC Seater", distance:620, durationHours:10, dep:"21:40", price:800, rating:4.3, offer:"1% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:620, durationHours:11, dep:"22:00", price:810, rating:4.2, offer:"2% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"23:30", price:790, rating:4.4, offer:"9% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Vikram Travels", type:"AC Seater", distance:620, durationHours:9, dep:"21:30", price:780, rating:4.1, offer:"6% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Vikram Travels", type:"Non-AC Seater", distance:620, durationHours:8, dep:"22:30", price:850, rating:4.4, offer:"4% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Orange Travels", type:"AC Sleeper", distance:620, durationHours:9, dep:"22:45", price:700, rating:3.0, offer:"10% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Orange Travels", type:"Non-AC Sleeper", distance:620, durationHours:9, dep:"23:00", price:770, rating:4.4, offer:"35% OFF" },
    { from:"Bengaluru", to:"Vijayawada", operator:"Zingbus Plus", type:"AC Seater", distance:620, durationHours:10, dep:"21:45", price:750, rating:3.4, offer:"25% OFF" },
     { from:"Bengaluru", to:"Vijayawada", operator:"Zingbus Plus", type:"Non-AC Seater", distance:620, durationHours:10, dep:"3:40", price:740, rating:3.4, offer:"15% OFF" },

    {from:"Bengaluru", to:"Chennai", operator:"Orange Travels", type:"AC Seater", distance:340, durationHours:7, dep:"06:00", price:450,
       rating:4.2, offer:"6% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Orange Travels", type:"Non-AC Seater", distance:340, durationHours:6, dep:"07:00", price:420, rating:4.9, offer:"7% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"IntrCity SmartBus", type:"AC Sleeper", distance:340, durationHours:8, dep:"06:30", price:480, rating:4.1, offer:"6% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"IntrCity SmartBus", type:"Non-AC Sleeper", distance:340, durationHours:6, dep:"08:00", price:430, rating:4.0, offer:"8% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Vikram Travels", type:"AC Seater", distance:340, durationHours:5, dep:"07:30", price:450, 
      rating:4.1, offer:"6% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Vikram Travels", type:"Non-AC Seater", distance:340, durationHours:6, dep:"06:00", price:450, rating:4.2, offer:"9% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Kaveri Travels", type:"AC Sleeper", distance:340, durationHours:6, dep:"09:00", price:490,
       rating:4.1, offer:"26% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Kaveri Travels", type:"Non-AC Sleeper", distance:340, durationHours:7, dep:"08:30", price:490, rating:4.1, offer:"25% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Zingbus Plus", type:"AC Seater", distance:340, durationHours:6, dep:"09:30", price:450, 
      rating:4.3, offer:"16% OFF" },
    {from:"Bengaluru", to:"Chennai", operator:"Zingbus Plus", type:"Non-AC Seater", distance:340, durationHours:6, dep:"09:45", price:430, rating:4.4, offer:"10% OFF" },
];

const fromSelect = document.getElementById("fromCity");
const toSelect = document.getElementById("toCity");
const dateInput = document.getElementById("journeyDate");
const todayBtn = document.getElementById("todayBtn");
const tomorrowBtn = document.getElementById("tomorrowBtn");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");
const infoBar = document.getElementById("infoBar");
const acFilter = document.getElementById("acFilter");




function fillCityOptions(){
  fromSelect.innerHTML = '<option value="">Select city</option>';
  toSelect.innerHTML = '<option value="">Select city</option>';
  cities.forEach(c=>{
    const o1=document.createElement("option"); o1.value=c; o1.textContent=c; fromSelect.appendChild(o1);
    const o2=document.createElement("option"); o2.value=c; o2.textContent=c; toSelect.appendChild(o2);
  });
}

function pad(n){ return n<10 ? "0"+n : n; }//it tells about the if the number is 1 then it insert 0 infront of it
function formatDateISOToDDMM(dateIso){
  const d = new Date(dateIso);//it tels about the dates
  return pad(d.getDate()) + "-" + pad(d.getMonth()+1) + "-" + d.getFullYear();
}

function addMinutesToTime(timeStr, mins){
  const parts=timeStr.split(":"); let h=parseInt(parts[0],10), m=parseInt(parts[1],10);
  const total = h*60+m+mins;
  const nh = Math.floor((total/60)%24); const nm = total%60;
  return pad(nh)+":"+pad(nm);
}
//variants

function generateVariants(base, count = 10) {
  const ops = ["Kaveri Travels", "Orange Tours", "IntrCity SmartBus", "Zingbus Plus", "Vikram Travels"];

  const variants = [];
  for (let i = 0; i < count; i++) {
    const op = ops[(ops.indexOf(base.operator) + i) % ops.length] || ops[i % ops.length];

    const mixType = i % 2 === 0
      ? base.type
      : (base.type.includes("AC") ? base.type.replace("AC", "Non-AC") : "AC Seater");

    const seaterOrSleeper = (i % 3 === 0) ? "Sleeper" : "Seater";

    const type = mixType.includes("Sleeper") || seaterOrSleeper === "Sleeper"
      ? mixType.replace("Seater", "Sleeper")
      : mixType.replace("Sleeper", "Seater");

    const timeShift = i * 30;
    const dep = addMinutesToTime(base.dep, timeShift);

    const durationMin = Math.round(base.durationHours * 60 + (i * 15 - 10));
    const arr = addMinutesToTime(dep, durationMin);

    const price = Math.max(250, Math.round(base.price * (1 + (i - 1) * 0.08)));
    const rating = (Math.round((base.rating - 0.3 + (i * 0.1)) * 10) / 10).toFixed(1);

    const offer = (i % 2 === 0) ? base.offer : (i === 1 ? "13% OFF" : "No offer");

    variants.push({
      from: base.from,
      to: base.to,
      name: op,
      type: type,
      distance: base.distance + (i * 5),
      duration: Math.floor(durationMin / 60) + "h " + (durationMin % 60) + "m",
      dep: dep,
      arr: arr,
      price: "₹" + price,
      rating: rating,
      offer: offer,
      seatsLeft: 5 + (i * 4),
      image: `https://www.plantmachineryvehicles.com/cloud/2021/07/08/B6wY14IS-1860x1050-9400-Intercity-coach-BS4-2020-newsintro@2-1200x677.jpg`
    });
  }

  return variants;
}

// Base route selection
function findBaseRoute(from, to) {
  return baseRoutes.find(r => r.from === from && r.to === to);
}

// Generate buses for a selected route
function getRouteBuses(from, to) {
  const base = findBaseRoute(from, to);
  if (!base) return []; 

  return generateVariants(base, 10); 
}



//cards
function showResults(routeKey, dateStr, list){
  resultsDiv.innerHTML = "";
  infoBar.style.display = "block";
  infoBar.textContent = `Showing ${list.length} buses from ${routeKey.replace(" - ", " to ")} on ${dateStr}.`;
  list.forEach(b=>{
    const card=document.createElement("div"); card.className="bus-card";
   card.innerHTML = `
  <img src="${b.image}" class="bus-image" alt="Bus Image">
  <div class="bus-left">
    <div class="bus-title">${b.name}</div>
    <div class="small-muted">${b.type} • Departure: <strong>${b.dep}</strong> | Arrival: <strong>${b.arr}</strong></div>
    <div style="margin-top:10px;">
      <span class="small-muted">Distance: ${b.distance} km | Duration: ${b.duration}</span>
    </div>
    <div style="margin-top:12px;">
      <span style="font-weight:600">Rating:</span> ${b.rating} ★ &nbsp; | &nbsp; 
      <span style="font-weight:600">Seats left:</span> ${b.seatsLeft} &nbsp; | &nbsp; 
      <span class="small-muted">${b.offer}</span>
    </div>
  </div>
  <div class="bus-right">
    <div style="font-size:20px; font-weight:700; color:#0b3b66">${b.price}</div>
    <div class="small-muted">Per seat</div>
    <div style="margin-top:12px;">
      <button class="btn-book" onclick="alert('Proceed to booking: ${b.name}');">Book Now</button>
      <button class="btn btn-outline-secondary btn-outline" style="margin-left:8px;">View Seats</button>
    </div>
  </div>
`;

    resultsDiv.appendChild(card);
  });
}

function searchHandler(){
  const from = fromSelect.value;
  const to = toSelect.value;
  const acType = acFilter.value; // for dropdownbox
  if(!from || !to || from===to){ infoBar.style.display="block"; infoBar.textContent="Please select two different cities."; resultsDiv.innerHTML=""; return; }
  const d = dateInput.value;
  const dateStr = d ? formatDateISOToDDMM(d) : "date not selected";
  const base = findBaseRoute(from,to);
  let list = [];
  if(base){
    list = generateVariants(base,10);
  } else {
    const reverse = findBaseRoute(to,from);
    if(reverse){
      list = generateVariants(reverse,10).map(x=>{
        const tmp = Object.assign({},x);
        const tFrom = tmp.from; tmp.from = tmp.to; tmp.to = tFrom;
        return tmp;
      });
    } else {
      resultsDiv.innerHTML = "<p style='text-align:center'>No buses found for this route.</p>";
      infoBar.style.display = "none";
      return;
    }
  }
  showResults(`${from} - ${to}`, dateStr, list);
}

todayBtn.addEventListener("click", ()=>{
  const t = new Date(); dateInput.value = t.toISOString().slice(0,10);
});
tomorrowBtn.addEventListener("click", ()=>{
  const t = new Date(); t.setDate(t.getDate()+1); dateInput.value = t.toISOString().slice(0,10);
});
searchBtn.addEventListener("click", searchHandler);

fillCityOptions();