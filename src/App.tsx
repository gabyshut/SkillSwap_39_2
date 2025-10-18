import React from "react";
import { ErrorPage } from "./shared/ui/error-page/errorPage";
import Footer from "./shared/ui/Footer/Footer";
import { CategoryList } from "./widgets/category-list/CategoryList";
import SelectList from "./shared/ui/select-list/selectList"
import { ListingCard } from "./entities/ListingCard/ListingCard";

const App: React.FC = () => {
  
  return (
  <div>
    <ErrorPage title='error'/>
    <Footer />
  <SelectList />
<ListingCard
  image="https://randomuser.me/api/portraits/women/12.jpg"
  userInfo={{
    name: "Иван Петров",
    city: "Москва",
    age: "29 лет",
  }}
  skills={[
    { id: 1, name: "JavaScript", description: "ES6+" },
    { id: 2, name: "React", description: "Hooks и компоненты" },
  ]}
  desiredSkills={[
   { id: 10, name: "TypeScript" },
  { id: 11, name: "Node.js" },
  ]}
/>
  
  </div>
)
};

export default App;
