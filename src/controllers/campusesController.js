//place controller functions here...
export const campuses = [
    { id: 1, code: "AUB", name: "Auburn Campus", city: "Auburn", open: true, programs: ["CS", "IT", "Nursing"] },
    { id: 2, code: "KCC", name: "Kent Campus", city: "Kent", open: true, programs: ["CS", "Business"] },
    { id: 3, code: "SEA", name: "Seattle Center", city: "Seattle", open: false, programs: ["Continuing Ed"] },
    { id: 4, code: "TAC", name: "Tacoma Site", city: "Tacoma", open: true, programs: ["Trades", "IT"] },
    { id: 5, code: "REN", name: "Renton Annex", city: "Renton", open: false, programs: ["ESL", "GED"] }
];
// console.log(campuses.id);


export const info = {
    message : " Campus directory routes",
    routes : ["GET /", "GET /about|/info", "GET /:id", "GET /search?city=&open=&program="]
    
}

export const campusID = (req, res) => {
    const { id } = req.params;

    const campus = campuses.find(el => el.id === Number(id));

    if(campus){
        res.status(200).json(campus);
    } else {
        res.status(404).json({ message: "Campus not found"});
    }

};

export const search = (req, res) => {
    const { city, open, program } = req.query;

    console.log(req.query);

    let results = campuses;

    if (program) {
        results = results.filter(el => el.programs.includes(program));
    }

    if (city) {
        results = results.filter(
            el => el.city.toLowerCase() === city.toLowerCase()
        );
    }

    if (open !== undefined) {
        const openBool = open === "true";
        results = results.filter(el => el.open === openBool);
    }

    if (results.length > 0) {
        return res.status(200).json(results);
    }

    return res.status(404).json({ message: "Campus not found" });
};
