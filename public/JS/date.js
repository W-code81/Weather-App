exports.getDate = () =>{
const today = new Date();

const options = {
    weekday: "short",
    month: "short",
    day:"numeric",
    // year: "numeric"
}

return today.toLocaleDateString("en-US" , options)

}

exports.getDay = () => {
const today = new Date();

const options = {
    weekday: "long"
}

return today.toLocaleDateString("en-US" , options)

}

