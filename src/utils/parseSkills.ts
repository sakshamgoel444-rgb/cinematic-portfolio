import fs from 'fs';
import path from 'path';

export interface SkillCategory {
  category: string;
  skills: string[];
}

export function getSkills(): SkillCategory[] {
  try {
    const skillsFilePath = path.join(process.cwd(), 'src/content/skills.md');
    const fileContent = fs.readFileSync(skillsFilePath, 'utf8');

    const lines = fileContent.split('\n');
    const categories: SkillCategory[] = [];
    let currentCategory: SkillCategory | null = null;

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;

      if (trimmed.startsWith('## ')) {
        // New category
        if (currentCategory) {
          categories.push(currentCategory);
        }
        currentCategory = {
          category: trimmed.replace('## ', '').trim(),
          skills: []
        };
      } else if (trimmed.startsWith('- ') && currentCategory) {
        // Skill item
        currentCategory.skills.push(trimmed.replace('- ', '').trim());
      }
    }

    if (currentCategory) {
      categories.push(currentCategory);
    }

    return categories;
  } catch (error) {
    console.error('Error parsing skills.md:', error);
    return [];
  }
}
