const { Faq } = require('../models');
const { Op } = require('sequelize');

exports.getFaqs = async (req, res) => {
  try {
    const { search } = req.query;
    const whereClause = {};
    
    if (search) {
      whereClause[Op.or] = [
        { question: { [Op.like]: `%${search}%` } },
        { answer: { [Op.like]: `%${search}%` } },
      ];
    }

    const faqs = await Faq.findAll({
      where: whereClause,
      order: [['sort_order', 'ASC'], ['created_at', 'DESC']],
    });
    res.json({ faqs });
  } catch (error) {
    console.error('Get FAQs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getFaq = async (req, res) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    res.json({ faq });
  } catch (error) {
    console.error('Get FAQ error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createFaq = async (req, res) => {
  try {
    const { question, answer, sort_order } = req.body;
    const faq = await Faq.create({ question, answer, sort_order: sort_order || 0 });
    res.status(201).json({ faq });
  } catch (error) {
    console.error('Create FAQ error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateFaq = async (req, res) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });

    const { question, answer, is_active, sort_order } = req.body;
    await faq.update({
      question: question || faq.question,
      answer: answer || faq.answer,
      is_active: is_active !== undefined ? is_active : faq.is_active,
      sort_order: sort_order !== undefined ? sort_order : faq.sort_order,
    });
    res.json({ faq });
  } catch (error) {
    console.error('Update FAQ error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteFaq = async (req, res) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq) return res.status(404).json({ message: 'FAQ not found' });
    await faq.destroy();
    res.json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Delete FAQ error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};