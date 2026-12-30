-- Return the first incomplete publication item. Source grades may list
-- subjects for which an assignment has never been made public.
WITH RECURSIVE skill_paths (start_id, end_id) AS (
 SELECT parent_skill_id,child_skill_id FROM skill_relations
 UNION
 SELECT p.start_id,r.child_skill_id FROM skill_paths p
 JOIN skill_relations r ON r.parent_skill_id=p.end_id
), curated AS (
 SELECT s.*,c.kind,c.topic_id FROM subjects s JOIN curricula c ON c.id=s.curriculum_id
), issues AS (
 SELECT 'Descrição ou fonte do tópico' AS problem,t.id AS item FROM topics t JOIN curricula c ON c.topic_id=t.id
 WHERE trim(coalesce(t.description,''))='' OR trim(coalesce(t.bibliographic_references,''))=''
 UNION ALL SELECT 'Exercício novo sem disciplina',e.id FROM exercises e
 WHERE NOT EXISTS(SELECT 1 FROM prior_exercises WHERE id=e.id)
 AND NOT EXISTS(SELECT 1 FROM subject_exercises WHERE exercise_id=e.id)
 UNION ALL SELECT 'Habilidade nova sem livro ou chave',k.name FROM skills k
 WHERE NOT EXISTS(SELECT 1 FROM prior_skills WHERE id=k.id)
 AND (trim(coalesce(k.bibliographic_references,''))='' OR trim(coalesce(k.catalog_key,''))='')
 UNION ALL SELECT 'Grade sem disciplinas ou referência',c.id FROM curricula c
 WHERE trim(coalesce(c.bibliographic_references,''))='' OR NOT EXISTS(SELECT 1 FROM subjects WHERE curriculum_id=c.id)
 UNION ALL SELECT 'Disciplina Forge sem origem ou atividade obrigatória',s.id FROM curated s WHERE s.kind='forge' AND
 (NOT EXISTS(SELECT 1 FROM subject_origins o JOIN curated r ON r.id=o.origin_id WHERE o.subject_id=s.id AND r.kind='source' AND r.topic_id=s.topic_id)
 OR NOT EXISTS(SELECT 1 FROM subject_exercises WHERE subject_id=s.id AND required=1))
 UNION ALL SELECT 'Atividade obrigatória arquivada',e.id FROM subject_exercises l
 JOIN exercises e ON e.id=l.exercise_id JOIN subjects s ON s.id=l.subject_id JOIN curricula c ON c.id=s.curriculum_id
 WHERE e.archived=1 AND l.required=1 AND c.kind='forge' AND c.archived=0
 UNION ALL SELECT 'Origem incompatível',o.subject_id FROM subject_origins o JOIN curated s ON s.id=o.subject_id
 JOIN curated r ON r.id=o.origin_id WHERE s.kind<>'forge' OR r.kind<>'source' OR r.topic_id<>s.topic_id
 UNION ALL SELECT 'Disciplina de origem sem referência',id FROM curated WHERE kind='source' AND trim(coalesce(bibliographic_references,''))=''
 UNION ALL SELECT 'Pré-requisito de outra grade',r.subject_id FROM prerequisites r
 JOIN subjects s ON s.id=r.subject_id JOIN subjects p ON p.id=r.requires_id WHERE s.curriculum_id<>p.curriculum_id
 UNION ALL SELECT 'Pré-requisito sem justificativa ou fonte',subject_id FROM prerequisites WHERE
 trim(reason)='' OR trim(author)='' OR trim(coalesce(bibliographic_references,''))=''
 UNION ALL SELECT 'Relação circular entre habilidades',k.name FROM skill_paths p
 JOIN skills k ON k.id=p.start_id WHERE p.start_id=p.end_id
 UNION ALL SELECT 'Exercício incompatível ou sem fundamentação',e.id FROM subject_exercises l
 JOIN exercises e ON e.id=l.exercise_id JOIN curated s ON s.id=l.subject_id
 WHERE s.topic_id<>e.topic_id OR (s.kind='forge' AND l.required IS NULL) OR e.id='cilindros' OR trim(coalesce(e.description,''))=''
 OR trim(coalesce(l.bibliographic_references,''))='' OR trim(coalesce(e.bibliographic_references,''))=''
 OR NOT EXISTS(SELECT 1 FROM skill_exercises WHERE exercise_id=e.id)
 UNION ALL SELECT 'Habilidade simulada ou sem referência ao livro',k.name FROM skills k WHERE
 (k.legacy_name IS NOT NULL OR trim(coalesce(k.bibliographic_references,''))='') AND
 (EXISTS(SELECT 1 FROM subject_skills WHERE skill_id=k.id) OR EXISTS(
 SELECT 1 FROM skill_exercises l JOIN subject_exercises e USING(exercise_id) WHERE l.skill_id=k.id))
) SELECT problem,item FROM issues LIMIT 1
