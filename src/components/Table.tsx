export default function Table({ custom, course }: { custom: string, course: string }) {
    console.log(custom);
    return (
        <div>Table = {custom} Course = {course} </div>
    )
}
