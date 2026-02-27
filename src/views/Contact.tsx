import { useMemo, useRef, useState } from "react"
import { generateRandomHexColor } from "../helpers/colorize"

export default function Contact() {
    const [firstName, setFirstName] = useState<string>("")
    const [lastName, setLastName] = useState<string>("")
    const [age, setAge] = useState<number>(0)


    const fullName = useMemo(
        () => (
            <div style={{ color: generateRandomHexColor() }}>Full name is : {firstName} {lastName}</div>
        )
        , [firstName, lastName]
    )


    const firstNameRef = useRef(null)
    console.log(firstNameRef)
    return (
        <div>
            <h2>Contact</h2>
            <input type="text" onChange={(ev) => setFirstName(ev.target.value)} ref={firstNameRef} />
            <input type="text" onChange={(ev) => setLastName(ev.target.value)} />
            <input type="number" onChange={(ev) => setAge(+ev.target.value)} />
            <h3>
                <div>First name is : {firstName}</div>
                <div>Last name id :{lastName}</div>
                {fullName}
                <div>Age is : {age}</div>
            </h3>
        </div>
    )
}
