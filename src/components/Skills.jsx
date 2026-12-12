
function Skills({ skilllist }){
    return (
        <ul className="skills">
            {skilllist.map((skill) => (
                <li className="skill">{skill}</li>
            ))}
        </ul>
    )
}

export default Skills;