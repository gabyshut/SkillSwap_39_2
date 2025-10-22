export type SkillDraft = {
  title: string;
  description: string;
  category: string;
  subcategory: string;
  image: string;
}

export type SkillFormErrors = {
  title?: string;
  description?: string;
  type?: string;
  category?: string;
  image?: string;
  tags?: string;
}