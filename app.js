const API_URL = "http://localhost:3001/weather"


const fetchData = async () => {
    try {
        const res = await fetch(API_URL)
        if (!res.ok) {
            // throw new Error("Error loading data from server")
            throw new Error("שגיאה בטעינת השרת")
        }

        // מתבצעת כבר המרה של ה json to javascript
        // זה קורה באופן אוטומטי
        const data = await res.json()

        document.getElementById("data").innerText = `City: ${data.city}, Temp: ${data.temp} C`
    } catch (error) {
        console.error(error)
        document.getElementById("data").innerText = "שגיאה בטעינת הנתונים"
    }
}

document.getElementById("weatherForm").addEventListener("submit", async (e) => {
    e.preventDefault()
    try {

        const city = document.getElementById("city").value
        const temp = document.getElementById("temp").value

        const res = await fetch(API_URL, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ city, temp })
        })

        if (!res.ok) {
            throw new Error("שגיאה בעדכון הנתונים")
        }

        fetchData()
    } catch (error) {
        alert(error.message)
    }
})

fetchData()

