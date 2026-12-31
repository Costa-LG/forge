SELECT json_group_array(json_object(
    'id', c.id, 'name', c.name, 'topic', t.name, 'topicId', t.id, 'topicImageUrl', t.image_url, 'description', t.description,
    'kind', c.kind, 'institution', c.institution, 'country', c.country,
    'version', c.version, 'source', c.bibliographic_references,
    'subjects', json((
        SELECT json_group_array(json_object(
            'id', s.id, 'name', s.name, 'period', s.period, 'description', s.description,
            'source', s.bibliographic_references, 'available', p.available, 'complete', p.complete,
            'assessment', s.assessment, 'assessmentSource', s.assessment_source,
            'passed', EXISTS(SELECT 1 FROM assessment_passes WHERE subject_id=s.id AND criterion=s.assessment),
            'origins', json((
                SELECT json_group_array(json_object('id', o.id, 'name', o.name, 'grade', g.name))
                FROM subject_origins l JOIN subjects o ON o.id=l.origin_id
                JOIN curricula g ON g.id=o.curriculum_id WHERE l.subject_id=s.id AND g.archived=0
            )),
            'requires', json((
                SELECT json_group_array(json_object(
                    'id', r.id, 'name', r.name, 'author', l.author, 'reason', l.reason,
                    'source', l.bibliographic_references, 'complete', pr.complete))
                FROM prerequisites l JOIN subjects r ON r.id=l.requires_id
                JOIN subject_progress pr ON pr.id=r.id WHERE l.subject_id=s.id
            )),
            'skills', json((
                SELECT json_group_array(json_object('id', k.id, 'name', k.name, 'imageUrl', k.image_url, 'source', k.bibliographic_references))
                FROM subject_skills l JOIN skills k ON k.id=l.skill_id WHERE l.subject_id=s.id
            )),
            'activities', json((
                SELECT json_group_array(json_object(
                    'id', e.id, 'name', e.name, 'imageUrl', e.image_url, 'description', e.description,
                    'source', l.bibliographic_references, 'reference', e.bibliographic_references,
                    'required', l.required, 'criterion', e.mastery_criterion,
                    'practiceAvailable', coalesce((
                        SELECT max(access.available) FROM subject_exercises link
                        JOIN subjects sub ON sub.id=link.subject_id
                        JOIN curricula gr ON gr.id=sub.curriculum_id
                        JOIN subject_access access ON access.id=sub.id
                        WHERE link.exercise_id=e.id AND gr.kind='forge' AND gr.archived=0
                    ), 1),
                    'skills', json((
                        SELECT json_group_array(json_object('id', k.id, 'name', k.name, 'imageUrl', k.image_url, 'source', k.bibliographic_references))
                        FROM skill_exercises se JOIN skills k ON k.id=se.skill_id WHERE se.exercise_id=e.id
                    )),
                    'done', EXISTS(SELECT 1 FROM completed_activities d
                                   WHERE d.subject_id=s.id AND d.exercise_id=e.id)
                ) ORDER BY l.required DESC, e.name)
                FROM subject_exercises l JOIN exercises e ON e.id=l.exercise_id WHERE l.subject_id=s.id AND e.archived=0
            ))
        ) ORDER BY s.position, s.id)
        FROM subjects s JOIN subject_access p ON p.id=s.id WHERE s.curriculum_id=c.id
    ))
) ORDER BY t.name, c.kind, c.name, c.id)
FROM curricula c JOIN topics t ON t.id=c.topic_id WHERE c.archived=0
