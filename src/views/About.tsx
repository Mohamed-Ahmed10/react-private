import Table from "../components/Table";

export default function About(props: { custom: string, course: string }) {

    return (
        <div>
            <h2>About</h2>
            {/* <Table custom={props.custom} course={props.course} /> */}
            <Table {...props} />
        </div>
    )
}
