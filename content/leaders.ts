// Líderes da Vispe que assinam os estudos de caso. O nome tem de ser igual ao
// salvo em case_studies.respondent_name (o editor do admin escolhe desta lista).
// Quem sai da empresa sai daqui: o site deixa de mostrar o nome nos estudos dele
// (assinatura volta a ser da Vispe) até o autor ser trocado no admin.

export type Leader = {
  name: string;
  /** Cargo em português; o inglês vem da tradução do estudo (en.respondentRole). */
  role: string;
  linkedin: string;
};

export const leaders: readonly Leader[] = [
  { name: "Pablo Constantino", role: "CEO", linkedin: "https://www.linkedin.com/in/pabloconstantino/" },
  {
    name: "Gabriel Fernandes Vieira",
    role: "Diretor de Operações",
    linkedin: "https://www.linkedin.com/in/gabriel-fernandes-vieira-30942b184/",
  },
  { name: "Mauricio Martins de Souza Vas", role: "CFO Estratégico", linkedin: "https://www.linkedin.com/in/omauriciovas/" },
  {
    name: "Rafael Cocolichio",
    role: "Head Partner de M&A",
    linkedin: "https://www.linkedin.com/in/rafael-cocolichio-119915198/",
  },
  {
    name: "Joseph Smith Andrade",
    role: "Head Partner Comercial",
    linkedin: "https://www.linkedin.com/in/joseph-smith-andrade-609500139/",
  },
];

const normalize = (name: string) => name.trim().toLocaleLowerCase("pt-BR");

/** Líder atual com esse nome, ou undefined (nome vazio ou de quem saiu). */
export function findLeader(name: string | undefined): Leader | undefined {
  if (!name?.trim()) return undefined;
  return leaders.find((leader) => normalize(leader.name) === normalize(name));
}
