import SkillListData from "../../data/skills-list-data"

const Skills = () => {
  return (
    <section id="skills" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className=" heading-font text-5xl mb-10"> Skills </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {SkillListData.map((category) => (
            <div key={category.category} className="border rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6"> {category.category} </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div key={skill.title} className="flex items-center gap-4">
                        <Icon size={28} />
                        <span>
                          {skill.title}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          ))}
      </div>
      </div>
    </section>
  );
}

export default Skills;