WITH credits AS (
 SELECT c.skill_id, s.exercise_id, sum(c.credited_seconds) AS seconds
 FROM session_credits c JOIN training_sessions s ON s.id=c.session_id
 GROUP BY c.skill_id, s.exercise_id
), links AS (
 SELECT l.skill_id, l.exercise_id
 FROM skill_exercises l JOIN exercises e ON e.id=l.exercise_id WHERE e.archived=0
 UNION
 SELECT skill_id, exercise_id FROM credits
), class_talents AS (
 SELECT e.topic_id, l.skill_id FROM links l JOIN exercises e ON e.id=l.exercise_id
 UNION
 SELECT g.topic_id, l.skill_id
 FROM subject_skills l JOIN subjects s ON s.id=l.subject_id
 JOIN curricula g ON g.id=s.curriculum_id WHERE g.archived=0
)
SELECT 'talent' AS kind, l.skill_id AS owner, l.exercise_id AS item, '' AS topic, coalesce(c.seconds,0)
 FROM links l LEFT JOIN credits c ON c.skill_id=l.skill_id AND c.exercise_id=l.exercise_id
UNION ALL
SELECT 'class', topic_id, CAST(skill_id AS TEXT), '', 0 FROM class_talents
UNION ALL
SELECT 'trail', s.id, l.exercise_id, g.topic_id, 0
 FROM subject_exercises l JOIN subjects s ON s.id=l.subject_id
 JOIN curricula g ON g.id=s.curriculum_id JOIN exercises e ON e.id=l.exercise_id
 WHERE g.kind='forge' AND g.archived=0
   AND (e.archived=0 OR EXISTS(SELECT 1 FROM training_sessions s WHERE s.exercise_id=e.id))
ORDER BY kind, owner, item
